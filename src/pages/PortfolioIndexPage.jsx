import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { portfolioChapters } from '../data/content';
import { portfolioChapterPath } from '../lib/routes';
import { PortfolioBreadcrumb } from '../components/portfolio/PortfolioShell';
import { Reveal } from '../components/Reveal';

export function PortfolioIndexPage() {
  return (
    <main id="main" className="section-y pt-24 md:pt-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <PortfolioBreadcrumb />
        <Reveal className="mt-6">
          <p className="eyebrow">Портфолио педагога</p>
          <h1 className="mt-1 font-display text-3xl font-semibold md:text-4xl">Оглавление</h1>
          <p className="mt-2 max-w-xl text-sm text-mist">
            Каждый раздел — отдельная страница. Внутри есть оглавление, «Назад» и переход к следующей главе.
          </p>
        </Reveal>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {portfolioChapters.map((ch, i) => (
            <Reveal key={ch.slug} delay={i * 0.04}>
              <li>
                <Link
                  to={portfolioChapterPath(ch.slug)}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-300/45 bg-white/80 px-5 py-4 transition hover:border-jade/40 hover:bg-white shadow-sm"
                >
                  <span>
                    <span className="font-display text-lg text-parchment group-hover:text-jade">{ch.title}</span>
                    {ch.lead && <span className="mt-1 block text-xs text-mist">{ch.lead}</span>}
                  </span>
                  <ArrowUpRight size={18} className="shrink-0 text-mist transition group-hover:text-gold" />
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>

        <Link to="/" className="btn-ghost mt-10 inline-flex gap-2">
          <ArrowLeft size={18} />
          На главную
        </Link>
      </div>
    </main>
  );
}