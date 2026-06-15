import { Link } from 'react-router-dom';

export default function DiagnosticCTA() {
  return (
    <section className="py-20 md:py-28 bg-gray-900 border-b border-gray-800">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <p className="text-xs text-white/40 tracking-[0.2em] uppercase mb-5">Koleksi Terbaru</p>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight mb-6">
          Tampil Percaya Diri dengan Penampilan Impian Anda
        </h2>
        <p className="text-white/40 text-base leading-relaxed max-w-xl mx-auto mb-10">
          Temukan koleksi pakaian pria berkualitas tinggi. Nyaman dipakai untuk segala aktivitas.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-white text-gray-900 font-medium px-7 py-3.5 hover:bg-gray-100 transition-colors"
        >
          Lihat Semua Produk
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </Link>
      </div>
    </section>
  );
}
