import { NavLink, Link } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';
import { portfolioChapters } from '../../data/content';
import { getChapterNeighbors, PORTFOLIO_INDEX } from '../../lib/routes';

function chapterLink(slug) {
  return `/portfolio/${slug}`;
}

export function PortfolioBreadcrumb({ currentLabel }) {
  return (
    <nav className="flex flex-wrap items-center gap-2 font-mono text-[0.7rem] text-mist" aria-label="Навигация">
      <Link to="/" className="transition hover:text-jade">
        Главная
      </Link>
      <span className="text-slate-400">/</span>
      <Link to={PORTFOLIO_INDEX} className="transition hover:text-jade">
        Портфолио
      </Link>
      {currentLabel && (
        <>
          <span className="text-slate-400">/</span>
          <span className="text-parchment">{currentLabel}</span>
        </>
      )}
    </nav>
  );
}

export function PortfolioTocAside({ currentSlug }) {
  return (
    <aside className="hidden lg:block">
      <p className="eyebrow mb-3">Разделы</p>
      <ul className="space-y-1">
        {portfolioChapters.map((ch) => (
          <li key={ch.slug}>
            <NavLink
              to={chapterLink(ch.slug)}
              className={({ isActive }) =>
                `block rounded-xl border px-3 py-2 text-sm transition ${
                  isActive || ch.slug === currentSlug
                    ? 'border-jade/45 bg-jade/12 text-parchment'
                    : 'border-transparent text-mist hover:border-slate-400/45 hover:bg-surface/90 hover:text-ink'
                }`
              }
            >
              {ch.label}
            </NavLink>
          </li>
        ))}
      </ul>
      <Link to={PORTFOLIO_INDEX} className="btn-ghost mt-6 inline-flex gap-2 text-sm !py-2 !px-4">
        <LayoutGrid size={16} />
        Все разделы
      </Link>
      <Link to="/" className="mt-3 inline-flex items-center gap-2 text-sm text-mist transition hover:text-jade">
        <ArrowLeft size={16} />
        На главную
      </Link>
    </aside>
  );
}

export function PortfolioMobileToc({ currentSlug }) {
  return (
    <div
      className="mb-6 flex gap-2 overflow-x-auto border-b border-slate-300/40 pb-3 lg:hidden"
      data-lenis-prevent-touch
      aria-label="Главы портфолио"
    >
      <Link
        to={PORTFOLIO_INDEX}
        className="shrink-0 rounded-full border border-slate-400/45 bg-surface/80 px-3 py-1.5 font-mono text-[0.65rem] text-mist"
      >
        Все разделы
      </Link>
      {portfolioChapters.map((ch) => (
        <NavLink
          key={ch.slug}
          to={chapterLink(ch.slug)}
          className={({ isActive }) =>
            `shrink-0 rounded-full border px-3 py-1.5 font-mono text-[0.65rem] transition ${
              isActive || ch.slug === currentSlug
                ? 'border-jade/45 bg-jade/10 text-parchment'
                : 'border-slate-400/40 bg-surface/70 text-mist hover:border-jade/40'
            }`
          }
        >
          {ch.label}
        </NavLink>
      ))}
    </div>
  );
}

export function PortfolioChapterNav({ slug }) {
  const { prev, next } = getChapterNeighbors(slug);
  return (
    <nav
      className="mt-10 flex flex-col gap-3 border-t border-slate-300/40 pt-8 sm:flex-row sm:items-center sm:justify-between"
      aria-label="Переход между главами"
    >
      {prev ? (
        <Link
          to={chapterLink(prev.slug)}
          className="btn-ghost inline-flex items-center gap-2 text-sm !py-2 !px-4"
        >
          <ChevronLeft size={18} />
          {prev.label}
        </Link>
      ) : (
        <Link to={PORTFOLIO_INDEX} className="btn-ghost inline-flex items-center gap-2 text-sm !py-2 !px-4">
          <ArrowLeft size={18} />
          Все разделы
        </Link>
      )}
      <Link to={PORTFOLIO_INDEX} className="btn-ghost text-center text-sm !py-2 !px-4 sm:order-none">
        Список разделов
      </Link>
      {next ? (
        <Link
          to={chapterLink(next.slug)}
          className="btn-primary inline-flex items-center justify-center gap-2 text-sm !py-2 !px-4 sm:ml-auto"
        >
          {next.label}
          <ChevronRight size={18} />
        </Link>
      ) : (
        <Link to="/" className="btn-ghost inline-flex items-center gap-2 text-sm !py-2 !px-4 sm:ml-auto">
          На главную
          <ChevronRight size={18} />
        </Link>
      )}
    </nav>
  );
}