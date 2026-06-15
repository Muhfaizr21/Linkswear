import React, { useState, useEffect } from 'react';
import { API_BASE, fetchJson } from '../lib/api';

export default function StatsSection() {
  const [statsData, setStatsData] = useState([
    { key: 'stats_years_exp', value: '5+', label: 'Tahun Pengalaman' },
    { key: 'stats_products_sold', value: '20K+', label: 'Produk Terjual' },
    { key: 'stats_satisfied_users', value: '7M+', label: 'Pengguna Puas' },
    { key: 'stats_official_stores', value: '4+', label: 'Mitra Toko Resmi' },
  ]);

  useEffect(() => {
    fetchJson(`${API_BASE}/api/public/config`)
      .then(res => {
        // fetchJson in lib/api.js already unwraps { status: 'success', data: ... }
        const config = res || {};
        setStatsData(prev => prev.map(item => ({
          ...item,
          value: config[item.key] || item.value
        })));
      })
      .catch(err => console.error('Error fetching stats:', err));
  }, []);

  return (
    <section className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 lg:divide-x divide-slate-100">
          {statsData.map((s, i) => (
            <div key={i} className="flex flex-col items-center justify-center text-center px-4 group">
              <span className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter mb-4 group-hover:scale-110 transition-transform duration-500">
                {s.value}
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-500">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
