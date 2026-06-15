export default function BrandLogos() {
  const brandTexts = [
    { icon: "bx bx-diamond", text: "Modern Wardrobe" },
    { icon: "bx bx-street-view", text: "Streetwear Culture" },
    { icon: "bx bx-layer", text: "Elevated Basics" },
    { icon: "bx bx-time", text: "Timeless Design" },
    { icon: "bx bx-check-shield", text: "Authentic Apparel" }
  ];

  const BrandItem = ({ item }) => (
    <span className="text-sm font-bold text-slate-700 tracking-widest uppercase flex items-center gap-3">
      <i className={`${item.icon} text-indigo-600 text-lg`}></i> {item.text}
    </span>
  );

  return (
    <section className="py-12 bg-white border-b border-slate-100 overflow-hidden relative">
      <style>
        {`
          @keyframes infinite-scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-infinite-scroll {
            animation: infinite-scroll 30s linear infinite;
            width: max-content;
          }
          .animate-infinite-scroll:hover {
            animation-play-state: paused;
          }
        `}
      </style>
      
      {/* Latar belakang gradient putih di ujung kiri dan kanan agar transisi mulus */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

      <div className="animate-infinite-scroll flex opacity-60">
        <div className="flex items-center gap-12 md:gap-24 px-6 md:px-12">
          {brandTexts.map((item, idx) => <BrandItem key={`a-${idx}`} item={item} />)}
        </div>
        <div className="flex items-center gap-12 md:gap-24 px-6 md:px-12">
          {brandTexts.map((item, idx) => <BrandItem key={`b-${idx}`} item={item} />)}
        </div>
        <div className="flex items-center gap-12 md:gap-24 px-6 md:px-12">
          {brandTexts.map((item, idx) => <BrandItem key={`c-${idx}`} item={item} />)}
        </div>
        <div className="flex items-center gap-12 md:gap-24 px-6 md:px-12">
          {brandTexts.map((item, idx) => <BrandItem key={`d-${idx}`} item={item} />)}
        </div>
      </div>
    </section>
  );
}
