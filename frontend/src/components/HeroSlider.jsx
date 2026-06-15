import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { sliders } from '../data/products';
import { PUBLIC_API_BASE, fetchJson, formatImage } from '../lib/api';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [banners, setBanners] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    fetchJson(`${PUBLIC_API_BASE}/banners`)
      .then(d => {
        const data = Array.isArray(d) ? d : (d.data || []);
        if (data.length > 0) setBanners(data);
        else setBanners(sliders);
      })
      .catch(() => setBanners(sliders));
  }, []);

  const activeSliders = (banners && banners.length > 0) ? banners : sliders;

  const goTo = useCallback((i) => {
    if (i === current || isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent(i);
      setIsAnimating(false);
    }, 400);
  }, [current, isAnimating]);

  useEffect(() => {
    if (activeSliders.length <= 1) return;
    const timer = setInterval(() => {
      goTo((current + 1) % activeSliders.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [activeSliders.length, current, goTo]);

  const slide = activeSliders[current % activeSliders.length] || activeSliders[0];
  const baseBg = slide.bg_color || slide.bg || '#0f172a';

  return (
    <section className="relative min-h-[500px] lg:min-h-[65vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 transition-colors duration-700" style={{ backgroundColor: baseBg }} />
      <div className="absolute inset-0 bg-black/40" />

      <div className={`relative z-10 w-full h-full transition-all duration-500 ease-out ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
        <div className="absolute inset-0">
          <img
            src={formatImage(slide.image)}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 py-24 min-h-[500px] lg:min-h-[75vh]">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6 max-w-4xl">
            {slide.title}
          </h1>
          {slide.subtitle && (
            <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
              {slide.subtitle}
            </p>
          )}
          <Link
            to={slide.link || "/shop"}
            className="inline-block bg-white text-gray-900 font-bold text-sm px-10 py-4 hover:bg-gray-100 transition-colors uppercase tracking-widest"
          >
            Shop Now
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        {activeSliders.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} aria-label={`Slide ${i + 1}`}>
            <div className={`h-0.5 rounded-full transition-all duration-500 ${i === current ? 'w-8 bg-white' : 'w-2 bg-white/20 hover:bg-white/40'}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
