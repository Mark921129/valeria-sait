import { useEffect } from 'react';

export function useMagnetic() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (matchMedia('(pointer: coarse)').matches) return;

    const strength = 0.06;
    const nodes = document.querySelectorAll('.btn-primary, .btn-ghost, .bento-cell');

    const handlers = [...nodes].map((el) => {
      let raf = 0;
      const onMove = (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const inBounds = Math.abs(dx) < r.width && Math.abs(dy) < r.height;
        const px = inBounds ? dx * strength : 0;
        const py = inBounds ? dy * strength : 0;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          el.style.setProperty('--mx', `${px}px`);
          el.style.setProperty('--my', `${py}px`);
        });
      };
      const onLeave = () => {
        el.style.setProperty('--mx', '0px');
        el.style.setProperty('--my', '0px');
      };
      el.addEventListener('pointermove', onMove, { passive: true });
      el.addEventListener('pointerleave', onLeave);
      return () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      };
    });

    return () => handlers.forEach((off) => off());
  }, []);
}