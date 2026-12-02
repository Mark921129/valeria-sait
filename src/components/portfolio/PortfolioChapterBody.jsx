import {
  careerSince,
  careerYears,
  careerTimeline,
  classroomGallery,
  copyDocumentGroups,
  dpoDocuments,
  dpoGallery,
  orderCopyGallery,
  pedagogyGallery,
  educationGallery,
  educationProfile,
  healthCards,
  methodTheme,
  portfolioMeta,
  projects,
  stats,
  teacherCertGallery,
  upbringingTimeline,
  workDirections,
} from '../../data/content';
import { DocumentList } from '../DocumentList';
import { GalleryGrid } from '../GalleryGrid';
import { MethodTabs } from '../MethodTabs';
import { PublicationsSection } from '../PublicationsSection';
import { SkillChips } from '../SkillChips';
import { StatCounter } from '../StatCounter';
import { Reveal } from '../Reveal';

export function PortfolioChapterBody({ slug, onOpenProject }) {
  switch (slug) {
    case 'overview':
      return <OverviewBody />;
    case 'certs':
      return <GalleryGrid items={teacherCertGallery} columns="grid-cols-2 lg:grid-cols-3" />;
    case 'pubs':
      return <PublicationsSection embedded />;
    case 'pedagogy':
      return <PedagogyBody onOpenProject={onOpenProject} gallery={pedagogyGallery} />;
    case 'extra':
      return <ExtraBody />;
    case 'method':
      return <MethodTabs embedded />;
    case 'classroom':
      return <GalleryGrid items={classroomGallery} columns="grid-cols-2 lg:grid-cols-2" />;
    case 'dpo':
      return (
        <>
          <GalleryGrid items={dpoGallery} columns="grid-cols-1 sm:grid-cols-2" />
          <div className="mt-6">
            <DocumentList items={dpoDocuments} compact />
          </div>
        </>
      );
    case 'copies':
      return <CopiesBody />;
    default:
      return null;
  }
}

function OverviewBody() {
  return (
  <>
    <p className="mb-6 text-sm text-mist">
      Портфолио ведётся с {portfolioMeta.portfolioSince}. {portfolioMeta.address}
    </p>
    <dl className="space-y-3 font-mono text-sm text-mist">
      <div className="flex justify-between gap-4 border-b border-slate-300/40 pb-3">
        <dt>Предметы</dt>
        <dd className="text-parchment">Английский · 中文</dd>
      </div>
      <div className="flex justify-between gap-4 border-b border-slate-300/40 pb-3">
        <dt>Школа</dt>
        <dd className="text-right text-parchment">МАОУ СОШ № 20</dd>
      </div>
      <div className="flex justify-between gap-4 border-b border-slate-300/40 pb-3">
        <dt>Стаж</dt>
        <dd className="text-right text-parchment">
          с {careerSince} г. ({careerYears} {careerYears < 5 ? 'года' : 'лет'})
        </dd>
      </div>
      <div className="flex justify-between gap-4 border-b border-slate-300/40 pb-3">
        <dt>Направления</dt>
        <dd className="max-w-xs text-right text-parchment">{workDirections.join(' · ')}</dd>
      </div>
      {educationProfile.map((ed) => (
        <div key={ed.level} className="flex flex-col gap-1 border-b border-slate-300/40 pb-3 sm:flex-row sm:justify-between">
          <dt>{ed.level}</dt>
          <dd className="text-parchment sm:max-w-md sm:text-right">
            {ed.place}
            {ed.detail ? ` · ${ed.detail}` : ''}
            {ed.href && (
              <a href={ed.href} target="_blank" rel="noopener noreferrer" className="mt-1 block text-jade hover:underline">
                Скан документа →
              </a>
            )}
          </dd>
        </div>
      ))}
    </dl>
    {educationGallery.length > 0 && (
      <div className="mt-6">
        <h3 className="font-display text-lg font-semibold">Диплом о высшем образовании</h3>
        <div className="mt-3 max-w-sm">
          <GalleryGrid items={educationGallery} columns="grid-cols-1" />
        </div>
      </div>
    )}
    <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-300/40">
      <table className="w-full min-w-[28rem] text-left font-mono text-xs">
        <thead className="border-b border-slate-300/40 bg-slate-50 text-mist">
          <tr>
            <th className="px-4 py-3 font-normal">Период</th>
            <th className="px-4 py-3 font-normal">Организация</th>
            <th className="px-4 py-3 font-normal">Предметы</th>
          </tr>
        </thead>
        <tbody className="text-parchment">
          {careerTimeline.map((row) => (
            <tr key={row.org} className="border-b border-slate-300/40 last:border-0">
              <td className="px-4 py-3 text-mist">
                {row.from} — {row.to}
              </td>
              <td className="px-4 py-3">{row.org}</td>
              <td className="px-4 py-3">{row.subjects}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-4">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.04}>
          <StatCounter value={s.value} suffix={s.suffix} label={s.label} />
        </Reveal>
      ))}
    </div>
    <div className="glass-panel mt-4 p-5">
      <h4 className="font-display text-lg">Методическая тема</h4>
      <p className="mt-3 text-sm leading-relaxed text-mist">{methodTheme}</p>
    </div>
    <div className="mt-4">
      <SkillChips />
    </div>
  </>
  );
}

function CopiesBody() {
  return (
  <>
    <p className="mb-5 text-sm text-mist">
      Официальные копии: приказы МАОУ СОШ № 20, справки, подтверждения публикаций и методических материалов — по образцу раздела «Копии документов» на Netfolio.
    </p>
    <GalleryGrid items={orderCopyGallery} columns="grid-cols-2 lg:grid-cols-3" />
    <div className="mt-8 space-y-8">
      {copyDocumentGroups.map(
        (group) =>
          group.items.length > 0 && (
            <div key={group.title}>
              <h3 className="font-display text-xl font-semibold">{group.title}</h3>
              <div className="mt-3">
                <DocumentList items={group.items} compact />
              </div>
            </div>
          )
      )}
    </div>
  </>
  );
}

function PedagogyBody({ onOpenProject, gallery }) {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="bento-cell flex h-full flex-col">
            <h4 className="font-display text-lg">{p.title}</h4>
            <p className="mt-2 flex-1 text-sm text-mist">{p.text}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.modalId && (
                <button type="button" className="btn-ghost text-sm !py-2 !px-4" onClick={() => onOpenProject(p.modalId)}>
                  Подробнее
                </button>
              )}
              {p.href && (
                <a className="doc-chip" href={p.href} target="_blank" rel="noopener noreferrer">
                  PDF →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {healthCards.map((card) => (
          <article key={card.title} className="bento-cell">
            <h4 className="font-display text-base">{card.title}</h4>
            <p className="mt-2 text-sm text-mist">{card.text}</p>
          </article>
        ))}
      </div>
      {gallery?.length > 0 && (
        <div className="mt-8">
          <h3 className="font-display text-xl font-semibold">СТиЭМ и наставничество</h3>
          <div className="mt-3">
            <GalleryGrid items={gallery} columns="grid-cols-1 sm:grid-cols-2" />
          </div>
        </div>
      )}
    </>
  );
}

function ExtraBody() {
  return (
    <ul className="space-y-3">
      {upbringingTimeline.map((item) => (
        <li key={item.title} className="glass-panel grid gap-2 p-4 md:grid-cols-[5rem_1fr]">
          <span className="font-mono text-xs uppercase tracking-widest text-gold">{item.time}</span>
          <div>
            <h4 className="font-display text-base">{item.title}</h4>
            <p className="mt-2 text-sm text-mist">{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}