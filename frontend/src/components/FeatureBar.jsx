const features = [
  { 
    icon: 'bx bx-cut',
    title: 'Premium Craftsmanship', 
    desc: 'Jahitan presisi dengan material kain pilihan berkualitas tinggi yang nyaman dipakai seharian.' 
  },
  { 
    icon: 'bx bx-package',
    title: 'Safe & Fast Delivery', 
    desc: 'Pengiriman aman ke seluruh Indonesia dengan garansi perlindungan produk hingga ke tangan Anda.' 
  },
  { 
    icon: 'bx bx-refresh',
    title: 'Easy Returns', 
    desc: 'Garansi tukar ukuran 7 hari jika produk tidak pas atau ada cacat produksi.' 
  },
  { 
    icon: 'bx bx-support',
    title: '24/7 Styling Support', 
    desc: 'Tim fashion advisor kami siap membantu Anda menemukan gaya yang paling tepat.' 
  },
];

export default function FeatureBar() {
  return (
    <section className="py-20 md:py-32 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full mb-6 shadow-sm">
            <i className="bx bx-check-shield text-indigo-600"></i>
            <p className="text-[10px] text-slate-600 font-bold tracking-[0.2em] uppercase">Why Choose Us</p>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Pengalaman Belanja <span className="text-indigo-600">Premium</span>
          </h2>
          <p className="text-slate-500 font-medium max-w-2xl mx-auto">Kami tidak hanya menjual pakaian, kami memberikan pengalaman dan kualitas terbaik dari hulu ke hilir untuk kepuasan Anda.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500">
                <i className={f.icon}></i>
              </div>
              <h3 className="text-slate-900 font-extrabold text-lg mb-3 tracking-tight">{f.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
