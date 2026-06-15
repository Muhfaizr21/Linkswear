import { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { PUBLIC_API_BASE, BUYER_API_BASE, fetchJson, formatImage } from '../lib/api';
import SEO from '../components/SEO';

const badgeColors = { hot: 'bg-red-500', trending: 'bg-blue-500', offer: 'bg-green-500', sale: 'bg-orange-500' };

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(s => (
        <svg key={s} width="12" height="12" viewBox="0 0 24 24" fill={s <= Math.floor(rating) ? '#facc15' : '#e5e7eb'}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

const sortOptions = ['Default', 'Harga Terendah', 'Harga Tertinggi', 'Rating Tertinggi', 'Terbaru'];
const priceRanges = [
  { label: 'Semua Harga', min: 0, max: Infinity },
  { label: 'Di bawah Rp500.000', min: 0, max: 500000 },
  { label: 'Rp500.000 - Rp1.000.000', min: 500000, max: 1000000 },
  { label: 'Rp1.000.000 - Rp3.000.000', min: 1000000, max: 3000000 },
  { label: 'Di atas Rp3.000.000', min: 3000000, max: Infinity },
];
const getPaginationRange = (current, total) => {
  const range = [];
  if (total <= 7) {
    for (let i = 1; i <= total; i++) {
      range.push(i);
    }
  } else {
    if (current <= 4) {
      for (let i = 1; i <= 5; i++) {
        range.push(i);
      }
      range.push('...');
      range.push(total);
    } else if (current >= total - 3) {
      range.push(1);
      range.push('...');
      for (let i = total - 4; i <= total; i++) {
        range.push(i);
      }
    } else {
      range.push(1);
      range.push('...');
      range.push(current - 1);
      range.push(current);
      range.push(current + 1);
      range.push('...');
      range.push(total);
    }
  }
  return range;
};

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const catParam = searchParams.get('cat');
  const searchParam = searchParams.get('search');

  const [activeCategory, setActiveCategory] = useState(catParam || 'Semua');
  const [sortBy, setSortBy] = useState('Default');
  const [priceRange, setPriceRange] = useState(0);
  const [viewMode, setViewMode] = useState('grid');
  const [liked, setLiked] = useState({});
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [allProducts, setAllProducts] = useState([]);
  const [allCategories, setAllCategories] = useState(['Semua']);
  const [loading, setLoading] = useState(true);
  const isLoggedIn = !!localStorage.getItem('token');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Search State - Synced with URL
  const searchTerm = searchParam || '';

  useEffect(() => {
    setActiveCategory(catParam || 'Semua');
  }, [catParam, searchParam]);

  useEffect(() => {
    Promise.all([
      fetchJson(`${PUBLIC_API_BASE}/products`),
      fetchJson(`${PUBLIC_API_BASE}/categories`),
    ]).then(([p, c]) => {
      const productListData = Array.isArray(p) ? p : (p.data || []);
      const categoryListData = Array.isArray(c) ? c : (c.data || []);

      setAllProducts(productListData);
      const categoriesFromProducts = Array.from(new Set(productListData.map(p => p.category).filter(Boolean)));
      const uniqueCats = Array.from(new Set([...categoryListData.map(cat => cat.name), ...categoriesFromProducts])).sort();
      setAllCategories(['Semua', ...uniqueCats]);
    }).catch(() => {
      setAllProducts([]);
      setAllCategories(['Semua']);
    }).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const fetchWishlist = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const d = await fetchJson(`${BUYER_API_BASE}/wishlist`);
        const products = Array.isArray(d) ? d : (d.data || d.products || []);
        const likedMap = {};
        products.forEach(p => { likedMap[p.id] = true; });
        setLiked(likedMap);
      } catch (_err) {
        console.error('Wishlist Fetch Error:', _err);
      }
    };
    fetchWishlist();
  }, []);

  const handleToggleWishlist = async (productId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Silakan login terlebih dahulu untuk menambah produk ke wishlist.');
      return;
    }

    try {
      const res = await fetchJson(`${BUYER_API_BASE}/wishlist/add`, {
        method: 'POST',
        body: JSON.stringify({ product_id: productId })
      });
      setLiked(prev => ({ ...prev, [productId]: res.saved }));
    } catch (_err) {
      alert('Gagal mengelola wishlist: ' + _err.message);
    }
  };

  const handleAddToCart = async (product) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Silakan login terlebih dahulu untuk berbelanja.');
      return;
    }

    try {
      const variantId = product.variants && product.variants.length > 0 ? product.variants[0].id : product.id;

      await fetchJson(`${BUYER_API_BASE}/cart/add`, {
        method: 'POST',
        body: JSON.stringify({
          product_id: product.id,
          product_variant_id: variantId,
          merchant_id: product.merchant_id || '00000000-0000-0000-0000-000000000000',
          quantity: 1
        })
      });
      window.dispatchEvent(new Event('cartUpdate'));
      window.dispatchEvent(new Event('openCart'));
    } catch (_err) {
      alert('Gagal menambah ke keranjang: ' + _err.message);
    }
  };

  let filtered = allProducts.filter(p => {
    // WooCommerce-style Visibility Filter
    // Non-admin users cannot see hidden/catalog/search-only products
    if (p.visibility === 'hidden') return false;
    if (p.visibility === 'catalog' && searchTerm) return false;
    if (p.visibility === 'search' && !searchTerm) return false;

    if (activeCategory !== 'Semua' && p.category !== activeCategory) return false;

    if (searchTerm) {
      const words = searchTerm.toLowerCase().split(/\s+/).filter(w => w.length > 0);
      const productName = p.name.toLowerCase();
      const isMatch = words.every(word => productName.includes(word));
      if (!isMatch) return false;
    }

    const price = p.price || 0;
    const range = priceRanges[priceRange];
    if (price < range.min || price > range.max) return false;

    if (minRating > 0 && (p.rating || 0) < minRating) return false;

    if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;

    return true;
  });

  const allBrands = Array.from(new Set(allProducts.map(p => p.brand).filter(b => b && b.trim() !== ""))).sort();

  if (sortBy === 'Harga Terendah') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sortBy === 'Harga Tertinggi') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sortBy === 'Rating Tertinggi') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  const totalPages = Math.ceil(filtered.length / productsPerPage);
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filtered.slice(indexOfFirstProduct, indexOfLastProduct);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, sortBy, priceRange, searchParam, selectedBrands, minRating]);

  const handleLocalSearch = (val) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (val) newParams.set('search', val);
      else newParams.delete('search');
      return newParams;
    }, { replace: true });
  };

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  return (
    <main className="bg-white min-h-screen">
      <SEO
        title={activeCategory === 'Semua' ? "Semua Produk - Linkswear" : `${activeCategory} - Linkswear`}
        description={`Jelajahi koleksi ${activeCategory === 'Semua' ? 'produk Fashion dan Gaya Hidup' : activeCategory} terbaik di Linkswear. Belanja sekarang dengan promo menarik.`}
        type="website"
      />
      <div className="lg:hidden border-b border-gray-100 bg-white">
        <div className="flex items-center gap-3 px-4 pt-3 pb-3">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Cari produk..."
              className="w-full px-4 py-2.5 border border-gray-200 outline-none focus:border-gray-400 transition-colors text-sm"
              value={searchTerm}
              onChange={(e) => handleLocalSearch(e.target.value)}
            />
          </div>
          <button onClick={() => setIsMobileFilterOpen(true)} className="px-4 py-2.5 border border-gray-200 text-sm hover:bg-gray-50 transition-colors">
            Filter
          </button>
        </div>
        <div className="flex items-center gap-2 px-4 pb-3 overflow-x-auto no-scrollbar">
          {allCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 text-xs whitespace-nowrap transition-colors border ${activeCategory === cat ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-200 text-gray-500 hover:border-gray-400'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="hidden lg:block lg:w-64 flex-shrink-0 space-y-6">
            <div className="border border-gray-100 p-6">
              <h3 className="font-medium text-gray-900 text-xs uppercase tracking-wider mb-5">Kategori</h3>
              <div className="space-y-1">
                {allCategories.map(cat => (
                  <button key={cat} onClick={() => setActiveCategory(cat)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-sm transition-colors ${activeCategory === cat ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900'}`}>
                    <span>{cat}</span>
                    <span className="text-[10px]">{cat === 'Semua' ? allProducts.length : allProducts.filter(p => p.category === cat).length}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-gray-100 p-6">
              <h3 className="font-medium text-gray-900 text-xs uppercase tracking-wider mb-5">Rentang Harga</h3>
              <div className="space-y-3">
                {priceRanges.map((range, i) => (
                  <label key={i} className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="price" checked={priceRange === i} onChange={() => setPriceRange(i)}
                      className="w-4 h-4 border-gray-300 text-gray-900 focus:ring-0" />
                    <span className={`text-sm ${priceRange === i ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>{range.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border border-gray-100 p-6">
              <h3 className="font-medium text-gray-900 text-xs uppercase tracking-wider mb-5">Rating</h3>
              <div className="space-y-3">
                {[5, 4, 3, 2, 1].map(r => (
                  <label key={r} className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="rating_filter" checked={minRating === r} onChange={() => setMinRating(prev => prev === r ? 0 : r)}
                      className="w-4 h-4 border-gray-300 text-gray-900 focus:ring-0" />
                    <div className="flex items-center gap-1.5">
                      <StarRating rating={r} />
                      <span className={`text-xs ${minRating === r ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
                        {r === 5 ? 'Bintang 5' : `Bintang ${r} +`}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="border border-gray-100 p-6">
              <h3 className="font-medium text-gray-900 text-xs uppercase tracking-wider mb-5">Brand</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                {allBrands.map(brand => (
                  <label key={brand} className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 border-gray-300 text-gray-900 focus:ring-0 rounded"
                      checked={selectedBrands.includes(brand)}
                      onChange={(e) => { if (e.target.checked) setSelectedBrands(prev => [...prev, brand]); else setSelectedBrands(prev => prev.filter(b => b !== brand)); }} />
                    <span className={`text-sm ${selectedBrands.includes(brand) ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>{brand}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            <div className="hidden lg:flex items-center justify-between gap-6 mb-10 border border-gray-100 p-5">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1 border border-gray-200">
                  <button onClick={() => setViewMode('grid')}
                    className={`px-3 py-2 text-xs transition-colors ${viewMode === 'grid' ? 'bg-gray-900 text-white' : 'text-gray-400 hover:text-gray-900'}`}>
                    Grid
                  </button>
                  <button onClick={() => setViewMode('list')}
                    className={`px-3 py-2 text-xs transition-colors ${viewMode === 'list' ? 'bg-gray-900 text-white' : 'text-gray-400 hover:text-gray-900'}`}>
                    List
                  </button>
                </div>

                <div className="relative min-w-[280px]">
                  <input type="text" placeholder="Cari produk..."
                    className="w-full px-4 py-2.5 border border-gray-200 outline-none focus:border-gray-400 transition-colors text-sm"
                    value={searchTerm} onChange={(e) => handleLocalSearch(e.target.value)} />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-400">Urut:</span>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-200 text-sm px-4 py-2.5 outline-none focus:border-gray-400 bg-white">
                  {sortOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
            </div>

            {searchParam && (
              <div className="mb-8 flex items-center gap-3 border border-gray-100 px-4 py-3">
                <span className="text-xs text-gray-500">Hasil: "{searchParam}"</span>
                <button onClick={() => { const p = new URLSearchParams(searchParams); p.delete('search'); setSearchParams(p); }}
                  className="text-gray-300 hover:text-gray-600 text-xs">✕</button>
                <span className="text-xs text-gray-300">{filtered.length} produk</span>
              </div>
            )}

            {loading ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-20 text-center">
                <div className="spinner-border text-blue-600"></div>
                <p className="text-gray-500 mt-3">Memuat produk...</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-20 text-center">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Produk Tidak Ditemukan</h3>
                <p className="text-gray-400 text-sm mb-8 max-w-xs mx-auto">
                  Maaf, kami tidak menemukan produk yang cocok dengan pencarian Anda.
                </p>

                {(searchParam?.toLowerCase().includes('kontak') || searchParam?.toLowerCase().includes('hubungi') || searchParam?.toLowerCase().includes('bantuan')) && (
                  <div className="border border-gray-100 p-6 max-w-sm mx-auto mb-8">
                    <p className="text-sm text-gray-900 mb-4">Mencari bantuan?</p>
                    <Link to="/contact" className="inline-flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 text-sm hover:bg-gray-800 transition-colors">
                      Hubungi Kami
                    </Link>
                  </div>
                )}

                {(searchParam?.toLowerCase().includes('tentang') || searchParam?.toLowerCase().includes('profil')) && (
                  <div className="border border-gray-100 p-6 max-w-sm mx-auto mb-8">
                    <p className="text-sm text-gray-900 mb-4">Tentang Linkswear</p>
                    <Link to="/peluang-bisnis" className="inline-flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 text-sm hover:bg-gray-800 transition-colors">
                      Pelajari
                    </Link>
                  </div>
                )}

                {(searchParam?.toLowerCase().includes('bisnis') || searchParam?.toLowerCase().includes('peluang') || searchParam?.toLowerCase().includes('affiliate')) && (
                  <div className="border border-gray-100 p-6 max-w-sm mx-auto mb-8">
                    <p className="text-sm text-gray-900 mb-4">Peluang Bisnis</p>
                    <Link to="/about" className="inline-flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 text-sm hover:bg-gray-800 transition-colors">
                      Info
                    </Link>
                  </div>
                )}

                <button onClick={() => setSearchParams({})}
                  className="px-6 py-3 bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors">
                  Hapus Semua Filter
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                {currentProducts.map(product => (
                  <div key={product.id} className="group bg-white border border-gray-100 hover:border-gray-200 transition-colors flex flex-col relative">
                    <Link to={`/product/${product.slug || product.id}`} className="block relative overflow-hidden bg-gray-50 aspect-square">
                      <img src={formatImage(product.image)} alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={e => { e.target.src = "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=800&q=80"; }} />
                      {product.badge && (
                        <div className="absolute top-2 left-2 z-10">
                          <span className={`px-2 py-0.5 text-[9px] font-medium text-white ${badgeColors[product.badgeClass] || 'bg-gray-900'}`}>{product.badge}</span>
                        </div>
                      )}
                      {isLoggedIn && (
                        <button onClick={e => { e.preventDefault(); handleToggleWishlist(product.id); }}
                          className={`absolute top-2 right-2 w-7 h-7 bg-white flex items-center justify-center transition-all ${liked[product.id] ? 'text-red-500' : 'text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100'}`}>
                          <svg className="w-3.5 h-3.5" fill={liked[product.id] ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>
                        </button>
                      )}
                    </Link>
                    <div className="p-4 flex flex-col flex-1">
                      <Link to={`/shop?cat=${product.category}`} className="text-[9px] text-gray-400 uppercase tracking-wider mb-1.5">{product.category}</Link>
                      <Link to={`/product/${product.slug || product.id}`} className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors leading-snug mb-2 line-clamp-2">
                        {product.name}
                      </Link>
                      <div className="flex items-center gap-1 mb-3">
                        <StarRating rating={product.rating || 0} />
                        <span className="text-[10px] text-gray-300">({product.reviews || 0})</span>
                      </div>
                      <div className="mt-auto flex items-center justify-between gap-2">
                        <div>
                          {product.old_price > product.price && (
                            <span className="text-[10px] text-gray-300 line-through block">Rp{product.old_price.toLocaleString('id')}</span>
                          )}
                          <span className="font-medium text-gray-900 text-sm">Rp{(product.price || 0).toLocaleString('id')}</span>
                        </div>
                        <button onClick={() => handleAddToCart(product)}
                          className="text-[11px] font-medium px-3.5 py-2 bg-gray-900 text-white hover:bg-gray-800 transition-colors shrink-0">
                          Beli
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-5">
                {currentProducts.map(product => (
                  <div key={product.id} className="border border-gray-100 p-5 flex flex-col md:flex-row gap-6">
                    <Link to={`/product/${product.slug || product.id}`} className="w-full md:w-48 h-48 flex-shrink-0 bg-gray-50 relative">
                      <img src={formatImage(product.image)} alt={product.name}
                        className="w-full h-full object-cover"
                        onError={e => { e.target.src = "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=800&q=80"; }} />
                    </Link>
                    <div className="flex-1 flex flex-col">
                      <Link to={`/shop?cat=${product.category}`} className="text-[10px] text-gray-400 uppercase tracking-wider mb-1.5">{product.category}</Link>
                      <Link to={`/product/${product.slug || product.id}`} className="text-base font-medium text-gray-900 hover:text-gray-600 transition-colors leading-snug mb-2">
                        {product.name}
                      </Link>
                      <div className="flex items-center gap-1 mb-4">
                        <StarRating rating={product.rating || 0} />
                        <span className="text-[10px] text-gray-300">({product.reviews || 0})</span>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <span className="font-medium text-gray-900">Rp{(product.price || 0).toLocaleString('id')}</span>
                        <button onClick={() => handleAddToCart(product)}
                          className="text-xs font-medium px-4 py-2.5 bg-gray-900 text-white hover:bg-gray-800 transition-colors">
                          Beli
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {totalPages > 1 && (
              <div className="flex items-center justify-center sm:justify-end gap-2 mt-16">
                <button onClick={() => { setCurrentPage(prev => Math.max(prev - 1, 1)); }}
                  disabled={currentPage === 1}
                  className={`px-3 py-1.5 border border-gray-200 text-xs transition-colors ${currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:text-gray-900 hover:border-gray-400'}`}>
                  Prev
                </button>
                {getPaginationRange(currentPage, totalPages).map((n, idx) => {
                  if (n === '...') return <span key={`dots-${idx}`} className="text-gray-300 text-xs px-1">...</span>;
                  return (
                    <button key={n} onClick={() => setCurrentPage(n)}
                      className={`px-3 py-1.5 text-xs border transition-colors ${n === currentPage ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-200 text-gray-500 hover:border-gray-400'}`}>
                      {n}
                    </button>
                  );
                })}
                <button onClick={() => { setCurrentPage(prev => Math.min(prev + 1, totalPages)); }}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-1.5 border border-gray-200 text-xs transition-colors ${currentPage === totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:text-gray-900 hover:border-gray-400'}`}>
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileFilterOpen(false)}></div>
          <div className="absolute bottom-0 left-0 right-0 bg-white max-h-[85vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-sm font-medium text-gray-900">Filter</h2>
                <button onClick={() => setIsMobileFilterOpen(false)} className="text-gray-400 text-xs hover:text-gray-900">Tutup</button>
              </div>
              <div className="space-y-8 pb-6">
                <div>
                  <h3 className="text-[10px] font-medium text-gray-400 uppercase tracking-wider mb-4">Urutkan</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {sortOptions.map(opt => (
                      <button key={opt} onClick={() => setSortBy(opt)}
                        className={`py-2.5 px-3 text-xs border transition-colors ${sortBy === opt ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-200 text-gray-500 hover:border-gray-400'}`}>
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-[10px] font-medium text-gray-400 uppercase tracking-wider mb-4">Harga</h3>
                  <div className="space-y-2">
                    {priceRanges.map((range, i) => (
                      <button key={i} onClick={() => setPriceRange(i)}
                        className={`w-full text-left py-3 px-4 text-xs border transition-colors ${priceRange === i ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-200 text-gray-500 hover:border-gray-400'}`}>
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-[10px] font-medium text-gray-400 uppercase tracking-wider mb-4">Rating</h3>
                  <div className="flex flex-wrap gap-2">
                    {[5, 4, 3, 2, 1].map(r => (
                      <button key={r} onClick={() => setMinRating(prev => prev === r ? 0 : r)}
                        className={`py-2 px-3 text-xs border transition-colors ${minRating === r ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-200 text-gray-500 hover:border-gray-400'}`}>
                        {r}★
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-[10px] font-medium text-gray-400 uppercase tracking-wider mb-4">Brand</h3>
                  <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                    {allBrands.map(brand => (
                      <button key={brand} onClick={() => { if (selectedBrands.includes(brand)) setSelectedBrands(prev => prev.filter(b => b !== brand)); else setSelectedBrands(prev => [...prev, brand]); }}
                        className={`py-2 px-3 text-xs border text-center transition-colors ${selectedBrands.includes(brand) ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-200 text-gray-500 hover:border-gray-400'}`}>
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <button onClick={() => setIsMobileFilterOpen(false)}
                className="w-full bg-gray-900 text-white py-3 text-sm font-medium hover:bg-gray-800 transition-colors">
                Tampilkan {filtered.length} Produk
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
