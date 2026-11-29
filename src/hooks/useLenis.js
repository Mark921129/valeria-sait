import { useEffect } from 'react';
import Lenis from 'lenis';

export function useLenis(onScroll) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => 1 - (1 - t) ** 3,
      smoothWheel: true,
      touchMultiplier: 1.15,
    });

    lenis.on('scroll', ({ scroll, limit }) => {
      onScroll?.(limit > 0 ? scroll / limit : 0);
    });

    let frame = 0;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    document.documentElement.classList.add('lenis');

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      document.documentElement.classList.remove('lenis');
    };
  }, [onScroll]);
}