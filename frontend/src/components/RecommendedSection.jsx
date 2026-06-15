import { useState, useEffect } from 'react';
import { PUBLIC_API_BASE, fetchJson } from '../lib/api';
import { ProductCard } from './ProductSection';
import { isAuthenticated } from '../lib/auth';

export default function RecommendedSection({ 
  productId = "",
  limit = 5, 
  title = "Rekomendasi Spesial ✨", 
  subtitle = "Berdasarkan aktivitas dan minat Anda.",
  className = ""
}) {
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRecommended = async () => {
      try {
        const url = productId 
          ? `${PUBLIC_API_BASE}/products/recommended?limit=${limit}&product_id=${productId}`
          : `${PUBLIC_API_BASE}/products/recommended?limit=${limit}`;
        const data = await fetchJson(url);
        setRecommended(Array.isArray(data) ? data : (data.data || []));
      } catch (_err) {
        console.error('Failed to load recommendations:', _err);
      } finally {
        setLoading(false);
      }
    };
    loadRecommended();
  }, [limit, productId]);

  if (!loading && recommended.length === 0) return null;

  return (
    <section className={`py-16 md:py-24 bg-transparent ${className}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <p className="text-xs text-gray-400 tracking-[0.2em] uppercase mb-4">Recommendations</p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{title}</h2>
          <p className="text-gray-400 text-sm mt-2">{isAuthenticated() ? subtitle : "Produk paling populer yang mungkin Anda suka."}</p>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="bg-gray-50 aspect-square animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
            {recommended.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
