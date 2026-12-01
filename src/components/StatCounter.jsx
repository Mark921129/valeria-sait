import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

export function StatCounter({ value, suffix = '', label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 900;
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - (1 - t) ** 3;
      start = Math.round(value * eased);
      setDisplay(start);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <div ref={ref} className="bento-cell !min-h-0 py-4 text-center">
      <p className="font-body text-3xl font-bold text-vermilion tabular-nums lining-nums md:text-4xl">
        {display}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-mist">{label}</p>
    </div>
  );
}