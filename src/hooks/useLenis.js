import { useEffect } from 'react';
import Lenis from 'lenis';
import { scrollApi } from '../lib/scrollApi';

export function useLenis(onScroll) {
  useEffect(() => {
    const coarse = matchMedia('(pointer: coarse)').matches;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => 1 - (1 - t) ** 3,
      smoothWheel: true,
      touchMultiplier: 1,
      /* На телефоне — нативная вертикальная прокрутка; горизонтальные ленты через allowNestedScroll. */
      syncTouch: !coarse,
      allowNestedScroll: 'smooth',
      anchors: { offset: scrollApi.headerOffset },
      prevent: (node) => {
        if (!(node instanceof Element)) return false;
        return Boolean(
          node.closest('[data-h-scroll], .h-scroll, [data-v-scroll], .v-scroll, [data-lenis-prevent]')
        );
      },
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