import { useEffect } from 'react';
import Lenis from 'lenis';
import { scrollApi } from '../lib/scrollApi';

export function useLenis(onScroll) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => 1 - (1 - t) ** 3,
      smoothWheel: true,
      touchMultiplier: 1,
      syncTouch: true,
      anchors: { offset: 0 },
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
    scrollApi.lenis = lenis;

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      scrollApi.lenis = null;
      document.documentElement.classList.remove('lenis');
    };
  }, [onScroll]);
}