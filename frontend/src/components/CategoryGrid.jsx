import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PUBLIC_API_BASE, fetchJson, formatImage } from '../lib/api';
import config from '../lib/config';

const CategoryGrid = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJson(`${PUBLIC_API_BASE}/categories`)
      .then(d => {
        const data = Array.isArray(d) ? d : (d.data || []);
        setCategories(data);
      })
      .catch(() => setCategories([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return null;
  if (categories.length === 0) return null;

  return (
    <section className="py-20 md:py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-xs text-gray-400 tracking-[0.2em] uppercase text-center mb-5">Categories</p>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-14">Telusuri Kategori</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
          {categories.slice(0, 5).map((cat, idx) => (
            <Link
              key={cat.id || idx}
              to={`/shop?cat=${cat.name}`}
              className="group flex flex-col items-center text-center gap-4"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-gray-50 border border-gray-100 group-hover:border-gray-300 transition-colors">
                <img
                  src={formatImage(cat.image || config.DEFAULT_IMG)}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
