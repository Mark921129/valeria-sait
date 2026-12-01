import { Navigate, useParams } from 'react-router-dom';
import { getChapterBySlug } from '../lib/routes';
import { PortfolioChapterBody } from '../components/portfolio/PortfolioChapterBody';
import {
  PortfolioBreadcrumb,
  PortfolioChapterNav,
  PortfolioMobileToc,
  PortfolioTocAside,
} from '../components/portfolio/PortfolioShell';
import { Reveal } from '../components/Reveal';

export function PortfolioChapterPage({ onOpenProject }) {
  const { slug } = useParams();
  const chapter = getChapterBySlug(slug);

  if (!chapter) {
    return <Navigate to="/portfolio" replace />;
  }

  return (
    <main id="main" className="section-y pt-24 md:pt-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <PortfolioBreadcrumb currentLabel={chapter.label} />
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(11rem,13rem)_1fr]">
          <PortfolioTocAside currentSlug={slug} />
          <div className="min-w-0">
            <PortfolioMobileToc currentSlug={slug} />
            <Reveal>
              <h1 className="font-display text-2xl font-semibold md:text-3xl">{chapter.title}</h1>
              {chapter.lead && <p className="mt-2 text-sm text-mist">{chapter.lead}</p>}
            </Reveal>
            <div className="mt-6">
              <PortfolioChapterBody slug={slug} onOpenProject={onOpenProject} />
            </div>
            <PortfolioChapterNav slug={slug} />
          </div>
        </div>
      </div>
    </main>
  );
}