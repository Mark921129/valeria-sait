import { useEffect } from 'react';

const LUXE = {
  display: '"Cormorant Garamond", "Noto Sans SC", Georgia, serif',
  body: '"Outfit", "Noto Sans SC", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};

/** Фиксированная типографика: вариант 3 — Warm Luxe */
export function FontThemeProvider({ children }) {
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--font-display', LUXE.display);
    root.style.setProperty('--font-body', LUXE.body);
    root.style.setProperty('--font-mono', LUXE.mono);
    root.dataset.fontTheme = 'luxe';
    try {
      localStorage.removeItem('portfolio-font-theme');
    } catch {
      /* ignore */
    }
  }, []);

  return children;
}