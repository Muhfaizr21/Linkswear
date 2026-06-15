const NewsletterSection = () => {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-xl mx-auto px-6 text-center">
        <p className="text-xs text-gray-400 tracking-[0.2em] uppercase mb-4">Newsletter</p>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
          Dapatkan Tips & Promo Eksklusif
        </h2>
        <p className="text-gray-400 text-sm mb-8">
          Jadilah yang pertama tahu tentang produk terbaru
        </p>

        <form className="flex gap-3 max-w-sm mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Alamat email"
            className="flex-1 px-4 py-3 border border-gray-200 text-sm outline-none focus:border-gray-400 transition-colors"
          />
          <button className="px-5 py-3 bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors">
            Gabung
          </button>
        </form>
        <p className="text-[10px] text-gray-300 mt-4">
          Dengan mendaftar, kamu menyetujui Kebijakan Privasi kami
        </p>
      </div>
    </section>
  );
};

export default NewsletterSection;
