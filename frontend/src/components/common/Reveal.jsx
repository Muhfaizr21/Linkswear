import { useRef, useEffect, useState } from 'react';

export default function Reveal({ children, className = '', delay = 0, style = {} }) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setRevealed(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`section-reveal ${revealed ? 'revealed' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
