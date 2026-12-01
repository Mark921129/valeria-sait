import {
  careerSince,
  careerYears,
  careerTimeline,
  classroomGallery,
  documents,
  educationProfile,
  healthCards,
  methodTheme,
  portfolioChapters,
  portfolioMeta,
  projects,
  stats,
  teacherCertGallery,
  upbringingTimeline,
  workDirections,
} from '../data/content';
import { DocumentList } from './DocumentList';
import { GalleryGrid } from './GalleryGrid';
import { MethodTabs } from './MethodTabs';
import { PublicationsSection } from './PublicationsSection';
import { Reveal } from './Reveal';
import { SkillChips } from './SkillChips';
import { StatCounter } from './StatCounter';

function Chapter({ id, title, lead, children }) {
  return (
    <div id={id} className="scroll-mt-32 border-t border-white/10 pt-16 first:border-0 first:pt-0">
      <Reveal>
        <h3 className="font-display text-2xl font-semibold text-parchment">{title}</h3>
        {lead && <p className="mt-2 max-w-2xl text-sm text-mist">{lead}</p>}
      </Reveal>
      <div className="mt-8">{children}</div>
    </div>
  );
}

export function PortfolioHub({ onOpenProject }) {
  return (
    <section id="portfolio" className="border-t border-white/10 bg-white/[0.02] py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="eyebrow">Портфолио педагога</p>
          <h2 className="mt-2 font-display text-4xl font-semibold">Всё в одном месте</h2>
          <p className="mt-4 max-w-2xl text-mist">
            Как в Netfolio: оглавление и главы на одной странице. Сертификаты, методика и документы — без прыжков по меню.
          </p>
        </Reveal>

        <nav
          className="sticky top-[4.5rem] z-20 mt-10 -mx-1 flex gap-2 overflow-x-auto border-b border-white/10 bg-ink/90 py-3 backdrop-blur-md"
          aria-label="Главы портфолио"
          data-lenis-prevent-touch
        >
          {portfolioChapters.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="shrink-0 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[0.7rem] text-mist transition hover:border-jade/40 hover:text-jade"
            >
              {ch.label}
            </a>
          ))}
        </nav>

        <div className="mt-6 space-y-4">
          <Chapter id="portfolio-overview" title="1. Общие сведения" lead={`Портфолио ведётся с ${portfolioMeta.portfolioSince}. ${portfolioMeta.address}`}>
            <dl className="space-y-3 font-mono text-sm text-mist">
              <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                <dt>Предметы</dt>
                <dd className="text-parchment">Английский · 中文</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                <dt>Школа</dt>
                <dd className="text-right text-parchment">МАОУ СОШ № 20</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                <dt>Стаж</dt>
                <dd className="text-right text-parchment">
                  с {careerSince} г. ({careerYears} {careerYears < 5 ? 'года' : 'лет'})
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                <dt>Направления</dt>
                <dd className="max-w-xs text-right text-parchment">{workDirections.join(' · ')}</dd>
              </div>
              {educationProfile.map((ed) => (
                <div key={ed.level} className="flex flex-col gap-1 border-b border-white/10 pb-3 sm:flex-row sm:justify-between">
                  <dt>{ed.level}</dt>
                  <dd className="text-parchment sm:max-w-md sm:text-right">
                    {ed.place}
                    {ed.detail ? ` · ${ed.detail}` : ''}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[28rem] text-left font-mono text-xs">
                <thead className="border-b border-white/10 bg-white/[0.04] text-mist">
                  <tr>
                    <th className="px-4 py-3 font-normal">Период</th>
                    <th className="px-4 py-3 font-normal">Организация</th>
                    <th className="px-4 py-3 font-normal">Предметы</th>
                  </tr>
                </thead>
                <tbody className="text-parchment">
                  {careerTimeline.map((row) => (
                    <tr key={row.org} className="border-b border-white/10 last:border-0">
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
            <MotionStatGrid />
            <div className="glass-panel mt-6 p-6">
              <h4 className="font-display text-lg">Методическая тема</h4>
              <p className="mt-3 text-sm leading-relaxed text-mist">{methodTheme}</p>
            </div>
            <div className="mt-6">
              <SkillChips />
            </div>
          </Chapter>

          <Chapter id="portfolio-certs" title="2. Мои сертификаты" lead="Сканы и PDF — нажмите для увеличения.">
            <GalleryGrid items={teacherCertGallery} columns="grid-cols-2 lg:grid-cols-3" />
          </Chapter>

          <Chapter id="portfolio-pubs" title="3. Публикации">
            <PublicationsSection embedded />
          </Chapter>

          <Chapter id="portfolio-pedagogy" title="4. Педагогическая деятельность" lead="Проекты, СТиЭМ, здоровьесбережение.">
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
            <QueueHealthCards />
          </Chapter>

          <Chapter id="portfolio-extra" title="5. Внеурочная и воспитательная работа">
            <ul className="space-y-3">
              {upbringingTimeline.map((item) => (
                <li key={item.title} className="glass-panel grid gap-3 p-5 md:grid-cols-[5rem_1fr]">
                  <span className="font-mono text-xs uppercase tracking-widest text-gold">{item.time}</span>
                  <div>
                    <h4 className="font-display text-base">{item.title}</h4>
                    <p className="mt-2 text-sm text-mist">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Chapter>

          <Chapter id="portfolio-method" title="6. Методическая деятельность">
            <MethodTabs />
          </Chapter>

          <Chapter id="portfolio-classroom" title="7. Материальная база" lead="Фото кабинета и уроков.">
            <GalleryGrid items={classroomGallery} columns="grid-cols-2 lg:grid-cols-2" />
          </Chapter>

          <Chapter id="portfolio-dpo" title="8. Дополнительное профессиональное образование">
            <DocumentList
              items={documents.filter((d) => d.topic.includes('ПК') || d.title.includes('Удостоверение') || d.title.includes('Pro-функциональность'))}
              compact
            />
          </Chapter>

          <Chapter id="portfolio-copies" title="9. Копии документов" lead="Полный список файлов для скачивания.">
            <DocumentList items={documents} />
          </Chapter>
        </div>
      </div>
    </section>
  );
}

function MotionStatGrid() {
  return (
    <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.04}>
          <StatCounter value={s.value} suffix={s.suffix} label={s.label} />
        </Reveal>
      ))}
    </div>
  );
}

function QueueHealthCards() {
  return (
    <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {healthCards.map((card) => (
        <article key={card.title} className="bento-cell">
          <h4 className="font-display text-base">{card.title}</h4>
          <p className="mt-2 text-sm text-mist">{card.text}</p>
        </article>
      ))}
    </div>
  );
}