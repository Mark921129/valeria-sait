import { useEffect } from 'react';
import { scrollApi } from '../lib/scrollApi';

/** Fallback, если Lenis ещё не инициализирован (Lenis сам обрабатывает якоря при `anchors: true`). */
export function useAnchorScroll() {
  useEffect(() => {
    const onClick = (e) => {
      if (scrollApi.lenis) return;

      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('target') === '_blank') return;
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      scrollApi.scrollTo(el);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}