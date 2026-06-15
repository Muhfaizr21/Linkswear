import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PUBLIC_API_BASE, BUYER_API_BASE, fetchJson, formatImage } from '../lib/api';
import { isAuthenticated } from '../lib/auth';
import config from '../lib/config';

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(s => (
        <svg key={s} width="10" height="10" viewBox="0 0 24 24" fill={s <= Math.floor(rating || 0) ? '#facc15' : '#e5e7eb'}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  );
}

export function ProductCard({ product }) {
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const [wishlisting, setWishlisting] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Cek apakah item ini sudah ada di wishlist saat mount/login
  useEffect(() => {
    if (isAuthenticated() && product.id) {
       fetchJson(`${BUYER_API_BASE}/wishlist/check?product_id=${product.id}`)
         .then(d => setIsSaved(d.is_wishlisted))
         .catch(() => {});
    }
  }, [product.id]);

  const toggleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated()) {
      alert('Silakan login untuk menyimpan produk favorit.');
      navigate('/login');
      return;
    }

    setWishlisting(true);
    try {
      if (isSaved) {
        await fetchJson(`${BUYER_API_BASE}/wishlist/remove?product_id=${product.id}`, { method: 'DELETE' });
        setIsSaved(false);
      } else {
        await fetchJson(`${BUYER_API_BASE}/wishlist/add`, {
          method: 'POST',
          body: JSON.stringify({ product_id: product.id })
        });
        setIsSaved(true);
      }
    } catch (_err) {
      alert(_err.message);
    } finally {
      setWishlisting(false);
    }
  };

  const addToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    // Logika Proteksi: Wajib Login
    if (!isAuthenticated()) {
      alert('Silakan login terlebih dahulu untuk menambah barang ke keranjang.');
      navigate('/login');
      return;
    }

    setAdding(true);
    try {
      await fetchJson(`${BUYER_API_BASE}/cart/add`, {
        method: 'POST',
        body: JSON.stringify({
          product_id: product.id,
          product_variant_id: product.variants?.[0]?.id || product.id,
          merchant_id: product.merchant_id || config.PUSAT_MERCHANT_ID,
          quantity: 1
        })
      });
      window.dispatchEvent(new Event('cartUpdate'));
      window.dispatchEvent(new Event('openCart'));

      // [Linkswear AI Recommendation] Track Interaction
      fetchJson(`${PUBLIC_API_BASE}/products/track`, {
        method: 'POST',
        body: JSON.stringify({ product_id: product.id, type: 'click' })
      }).catch(() => {});
    } catch (_err) {
      alert(_err.message);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="group flex flex-col h-full relative">
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden bg-gray-50 aspect-square">
        <img src={formatImage(product.image)} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />

        {product.stock <= 0 && (
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
            <span className="bg-gray-900 text-white text-xs font-medium px-4 py-1.5">Stok Habis</span>
          </div>
        )}

        {product.old_price > product.price && (
          <div className="absolute top-3 left-3">
            <span className="bg-primary text-white text-[10px] font-medium px-2 py-0.5">
              -{Math.round((1 - product.price / product.old_price) * 100)}%
            </span>
          </div>
        )}

        <button
          onClick={toggleWishlist}
          disabled={wishlisting}
          className={`absolute top-3 right-3 w-8 h-8 bg-white/90 flex items-center justify-center transition-all ${isSaved ? 'text-red-500' : 'text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100'}`}
        >
          {wishlisting ? (
            <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
          ) : (
            <svg className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          )}
        </button>
      </Link>

      <div className="py-4 flex flex-col flex-1 text-left">
        <Link to={`/shop?cat=${product.category}`} className="text-[9px] text-gray-400 uppercase tracking-wider mb-1.5 block">{product.category}</Link>
        <Link to={`/product/${product.id}`} className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors leading-snug mb-2 line-clamp-2">
          {product.name}
        </Link>

        <div className="flex items-center gap-1 mb-3">
          <StarRating rating={product.rating || 0} />
          <span className="text-[10px] text-gray-300">({product.reviews || 0})</span>
        </div>

        <div className="mt-auto pt-2 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-medium text-gray-900 text-sm">Rp{(product.price || 0).toLocaleString('id-ID')}</span>
            {product.old_price > product.price && (
              <span className="text-[11px] text-gray-300 line-through">Rp{product.old_price.toLocaleString('id-ID')}</span>
            )}
          </div>
          <button
            onClick={addToCart}
            disabled={adding || product.stock <= 0}
            className={`text-[11px] font-medium px-3.5 py-2 transition-colors shrink-0 ${product.stock <= 0 ? 'bg-gray-50 text-gray-300 cursor-not-allowed' : 'bg-gray-900 text-white hover:bg-gray-800'}`}
          >
            {adding ? (
              <svg className="w-3 h-3 animate-spin mx-auto" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
            ) : (product.stock <= 0 ? 'Habis' : 'Beli')}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductSection({ title = "Koleksi Terpopuler Linkswear ✨", subtitle = "Pilihan produk fashion terbaik yang paling dicintai oleh komunitas kami.", limit = 3 }) {
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJson(`${PUBLIC_API_BASE}/products?sort=popular&limit=${limit}`)
      .then(d => {
        const data = Array.isArray(d) ? d : (d.data || []);
        setTrending(data);
      })
      .catch(() => setTrending([]))
      .finally(() => setLoading(false));
  }, [limit]);

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <p className="text-xs text-gray-400 tracking-[0.2em] uppercase mb-4">Products</p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{title}</h2>
          <p className="text-gray-400 text-sm mt-2 max-w-xl mx-auto">{subtitle}</p>
        </div>
        
        {loading ? (
             <div className="text-center py-20"><div className="w-8 h-8 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin mx-auto"></div></div>
        ) : (
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-5 pb-8 no-scrollbar">
                {trending.map(p => (
                  <div key={p.id} className="snap-start shrink-0 w-[75vw] sm:w-[45vw] md:w-[30vw] lg:w-[22vw]">
                    <ProductCard product={p} />
                  </div>
                ))}
            </div>
        )}
        
        <div className="mt-12 text-center">
          <Link to="/shop" className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-gray-900 transition-colors tracking-wider uppercase">
            Lihat Semua Produk
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
