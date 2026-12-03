import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { portfolioMeta, projectModals } from './data/content';
import { Header } from './components/Header';
import { ContentModal } from './components/ContentModal';
import { ScrollControls } from './components/ScrollControls';
import { HomePage } from './pages/HomePage';
import { PortfolioChapterPage } from './pages/PortfolioChapterPage';
import { PortfolioIndexPage } from './pages/PortfolioIndexPage';
import { useAnchorScroll } from './hooks/useAnchorScroll';
import { useLenis } from './hooks/useLenis';
import { useMagnetic } from './hooks/useMagnetic';
import { useOrbitalWebGL } from './hooks/useOrbitalWebGL';
import { scrollApi } from './lib/scrollApi';

function AppShell() {
  const canvasRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [projectModalId, setProjectModalId] = useState(null);
  const [activeSection, setActiveSection] = useState('top');
  const location = useLocation();

  const onScrollProgress = useCallback((p) => setProgress(p), []);
  useLenis(onScrollProgress);
  useAnchorScroll();
  useOrbitalWebGL(canvasRef);
  useMagnetic();

  useEffect(() => {
    if (location.pathname !== '/') {
      scrollApi.scrollToTop();
      return;
    }
    if (!location.hash) return undefined;
    const id = location.hash.slice(1);
    const timer = window.setTimeout(() => scrollApi.scrollToSectionId(id), 0);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (location.pathname.startsWith('/portfolio')) {
      setActiveSection('portfolio');
    }
  }, [location.pathname]);

  const headerSection =
    location.pathname.startsWith('/portfolio') ? 'portfolio' : activeSection;

  return (
    <>
      <canvas id="webgl-canvas" ref={canvasRef} aria-hidden />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-parchment focus:px-4 focus:py-2 focus:text-ink"
      >
        К содержанию
      </a>

      <Header
        progress={progress}
        activeSection={headerSection}
        onHomeSectionSelect={setActiveSection}
      />
      <ScrollControls progress={progress} />

      <Routes>
        <Route path="/" element={<HomePage onSectionChange={setActiveSection} />} />
        <Route path="/portfolio" element={<PortfolioIndexPage />} />
        <Route path="/portfolio/:slug" element={<PortfolioChapterPage onOpenProject={setProjectModalId} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer className="border-t border-slate-400/50 bg-surface/85 py-6 backdrop-blur-sm shadow-glass">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-sm text-mist md:flex-row md:justify-between md:px-8">
          <p>Дубровина Валерия Вячеславовна · Учитель EN · 中文 · МАОУ СОШ № 20</p>
          <p className="font-mono text-xs">
            Портфолио с {portfolioMeta.portfolioSince} · обновлено{' '}
            {new Date().toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })} · ©{' '}
            {new Date().getFullYear()}
          </p>
        </div>
      </footer>

      <ContentModal
        open={Boolean(projectModalId)}
        onClose={() => setProjectModalId(null)}
        content={projectModalId ? projectModals[projectModalId] : null}
      />
    </>
  );
}

export default function App() {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;
  return (
    <BrowserRouter basename={basename}>
      <AppShell />
    </BrowserRouter>
  );
}