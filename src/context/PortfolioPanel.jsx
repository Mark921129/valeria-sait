import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { scrollApi } from '../lib/scrollApi';

const PortfolioPanelContext = createContext(null);

export function PortfolioPanelProvider({ children }) {
  const [open, setOpen] = useState(false);

  const openPortfolio = useCallback((chapterId) => {
    setOpen(true);
    if (chapterId) {
      window.setTimeout(() => {
        const el = document.getElementById(chapterId);
        if (el) scrollApi.scrollTo(el);
      }, 380);
    }
  }, []);

  const closePortfolio = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('target') === '_blank') return;
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const id = href.slice(1);

      if (id === 'portfolio') {
        e.preventDefault();
        openPortfolio();
        return;
      }
      if (id.startsWith('portfolio-')) {
        e.preventDefault();
        openPortfolio(id);
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [openPortfolio]);

  const value = useMemo(
    () => ({ open, openPortfolio, closePortfolio }),
    [open, openPortfolio, closePortfolio]
  );

  return <PortfolioPanelContext.Provider value={value}>{children}</PortfolioPanelContext.Provider>;
}

export function usePortfolioPanel() {
  const ctx = useContext(PortfolioPanelContext);
  if (!ctx) throw new Error('usePortfolioPanel: нет PortfolioPanelProvider');
  return ctx;
}