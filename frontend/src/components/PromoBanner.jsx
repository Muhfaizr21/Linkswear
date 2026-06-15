import { Link } from 'react-router-dom';

export default function PromoBanner() {
  return (
    <section className="py-12 md:py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-5">
          <div className="md:col-span-2 bg-gray-900 min-h-[200px] flex items-center p-8 md:p-10">
            <div>
              <p className="text-white/40 text-[10px] tracking-[0.2em] uppercase mb-3">Premium Care</p>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4 max-w-sm leading-tight">Dapatkan Set Glowing Eksklusif Linkswear</h3>
              <a href="/shop" className="inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white transition-colors tracking-wider uppercase">
                Belanja Sekarang
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <div className="bg-primary p-6 min-h-[90px] flex items-center">
              <div>
                <p className="text-white/50 text-[10px] tracking-[0.2em] uppercase mb-2">Bundle</p>
                <h3 className="text-base md:text-lg font-bold text-white">Anti-Aging Set</h3>
                <Link to="/shop" className="inline-flex items-center gap-1 text-xs text-white/60 hover:text-white mt-2 transition-colors">
                  Beli
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </Link>
              </div>
            </div>
            <div className="bg-amber-500 p-6 min-h-[90px] flex items-center">
              <div>
                <p className="text-white/50 text-[10px] tracking-[0.2em] uppercase mb-2">Travel</p>
                <h3 className="text-base md:text-lg font-bold text-white">Mini Glow Kit</h3>
                <Link to="/shop" className="inline-flex items-center gap-1 text-xs text-white/60 hover:text-white mt-2 transition-colors">
                  Beli
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
