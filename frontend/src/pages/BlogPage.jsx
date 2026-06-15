import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PUBLIC_API_BASE, fetchJson, formatImage } from '../lib/api';
import config from '../lib/config';
import SEO from '../components/SEO';

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');

  const categories = ['Semua', 'Tips', 'fashion', 'Lifestyle', 'Promo', 'Gaya Hidup'];

  useEffect(() => {
    fetchJson(`${PUBLIC_API_BASE}/blogs`)
      .then(d => {
        const data = d || [];
        setPosts(data);
        setFilteredPosts(data);
      })
      .catch(() => {
        setPosts([]);
        setFilteredPosts([]);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = posts;
    if (category !== 'Semua') result = result.filter(p => (p.category || '').toLowerCase() === category.toLowerCase());
    if (search) result = result.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || (p.summary || '').toLowerCase().includes(search.toLowerCase()));
    setFilteredPosts(result);
  }, [search, category, posts]);

  return (
    <main className="bg-white min-h-screen">
      <SEO 
        title="Blog & Edukasi - Linkswear"
        description="Temukan berbagai tips Fashion, panduan perawatan, dan informasi terbaru dari Linkswear."
      />
      <section className="border-b border-gray-100 py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">Blog & Edukasi</h1>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto mb-10">
            Temukan tips fashion, panduan perawatan, dan informasi terbaru dari Linkswear
          </p>
          <div className="space-y-6">
            <input type="text" placeholder="Cari artikel..."
              value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full px-5 py-3.5 border border-gray-200 outline-none focus:border-gray-400 transition-colors text-sm" />
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map(cat => (
                <button key={cat} onClick={() => setCategory(cat)}
                  className={`px-4 py-1.5 text-xs transition-colors border ${category === cat ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-200 text-gray-500 hover:border-gray-400'}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        {loading ? (
          <div className="text-center py-20">
            <div className="w-8 h-8 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-xs text-gray-400">Memuat Artikel...</p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-20 border border-gray-100 p-10 max-w-md mx-auto">
            <p className="text-gray-900 font-medium mb-2">Tidak Ada Artikel</p>
            <p className="text-gray-400 text-sm mb-6">Tidak ditemukan artikel yang sesuai</p>
            <button onClick={() => { setSearch(''); setCategory('Semua'); }} className="text-xs text-gray-500 hover:text-gray-900 underline">Reset Filter</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {filteredPosts.map((post, idx) => (
              <article key={post.id} className="bg-white border border-gray-100 hover:border-gray-200 transition-colors flex flex-col">
                <Link to={`/blog/${post.slug || post.id}`} className="block relative overflow-hidden bg-gray-50 aspect-[16/10]">
                  <img src={formatImage(post.image) || config.DEFAULT_IMG}
                    alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-2 left-2 bg-white text-[9px] text-gray-500 px-2 py-0.5">{post.category || 'Tips'}</span>
                </Link>
                <div className="p-4 md:p-5 flex-1 flex flex-col">
                  <p className="text-[10px] text-gray-300 mb-2">{new Date(post.created_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                  <Link to={`/blog/${post.slug || post.id}`} className="text-sm md:text-base font-medium text-gray-900 hover:text-gray-600 transition-colors leading-snug mb-2 line-clamp-2">
                    {post.title}
                  </Link>
                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 mb-4 flex-1">
                    {post.summary || ''}
                  </p>
                  <Link to={`/blog/${post.slug || post.id}`} className="inline-flex items-center gap-1 text-[10px] text-gray-400 hover:text-gray-900 transition-colors uppercase tracking-wider">
                    Baca
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
