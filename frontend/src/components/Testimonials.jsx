const reviews = [
  {
    name: 'Anmiira Zulaika',
    role: 'Loyal Customer',
    text: 'Suka banget sama teksturnya yang ringan dan cepat meresap. Dalam 2 minggu penampilan aku jadi lebih cerah dan noda hitam mulai memudar. Linkswear bener-bener game changer!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
  },
  {
    name: 'Melissa J. Talley',
    role: 'Beauty Enthusiast',
    text: 'Awalnya ragu nyobain karena penampilan aku sensitif banget. Tapi pas coba Night Cream-nya, paginya muka jadi kenyal banget dan gak ada iritasi sama sekali. Love it!',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
  },
  {
    name: 'Rini M.',
    role: 'Verified Buyer',
    text: 'Packaging-nya mewah banget, dapet free konsultasi juga dari adminnya yang ramah. Pengiriman cuma sehari udah nyampe. Hasilnya memuaskan untuk mencerahkan gaya.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop'
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-xs text-gray-400 tracking-[0.2em] uppercase text-center mb-5">Testimonials</p>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-14">Apa Kata Komunitas Kami</h2>

        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {reviews.map((r, i) => (
            <div key={i} className="border border-gray-100 p-8">
              <div className="flex items-center gap-1 mb-5">
                {[...Array(5)].map((_, idx) => (
                  <svg key={idx} className="w-3.5 h-3.5 text-gray-300" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                ))}
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-8">"{r.text}"</p>
              <div className="flex items-center gap-3 pt-5 border-t border-gray-50">
                <img src={r.avatar} alt={r.name} className="w-9 h-9 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{r.name}</p>
                  <p className="text-[11px] text-gray-400">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
