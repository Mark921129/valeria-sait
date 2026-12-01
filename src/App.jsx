import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, Heart, Languages, Sparkles } from 'lucide-react';
import {
  careerSince,
  careerYears,
  contentNeeds,
  careerTimeline,
  documents,
  educationProfile,
  portfolioMeta,
  workDirections,
  healthCards,
  methodTheme,
  projectModals,
  projects,
  stats,
  studentAchievements,
  upbringingTimeline,
} from './data/content';
import { Header } from './components/Header';
import { MediaGallery } from './components/MediaGallery';
import { MethodTabs } from './components/MethodTabs';
import { PublicationsSection } from './components/PublicationsSection';
import { ContentModal } from './components/ContentModal';
import { Reveal } from './components/Reveal';
import { ScrollControls } from './components/ScrollControls';
import { PortfolioMap } from './components/PortfolioMap';
import { SkillChips } from './components/SkillChips';
import { StatCounter } from './components/StatCounter';
import { useAnchorScroll } from './hooks/useAnchorScroll';
import { useLenis } from './hooks/useLenis';
import { useMagnetic } from './hooks/useMagnetic';
import { useOrbitalWebGL } from './hooks/useOrbitalWebGL';

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export default function App() {
  const canvasRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [projectModalId, setProjectModalId] = useState(null);
  const [activeSection, setActiveSection] = useState('top');

  const onScrollProgress = useCallback((p) => setProgress(p), []);
  useLenis(onScrollProgress);
  useAnchorScroll();
  useOrbitalWebGL(canvasRef);
  useMagnetic();

  useEffect(() => {
    const ids = ['top', 'portrait', 'method', 'publications', 'projects', 'gallery', 'upbringing', 'students', 'results', 'health', 'docs', 'contact'];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5] }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <canvas id="webgl-canvas" ref={canvasRef} aria-hidden />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-parchment focus:px-4 focus:py-2 focus:text-ink"
      >
        К содержанию
      </a>

      <Header progress={progress} activeSection={activeSection} />
      <ScrollControls progress={progress} />

      <main id="main" className="relative min-w-0 max-w-full">
        <section id="top" className="relative min-h-[92vh] pt-32">
          <div className="mx-auto grid max-w-6xl grid-cols-12 gap-6 px-5 md:px-8">
            <Reveal className="col-span-12 pt-4 lg:col-span-7 lg:pt-12">
              <p className="eyebrow mb-4">Личное портфолио · языки и культура</p>
              <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight lg:text-[4.25rem]">
                Учитель{' '}
                <span className="bg-gradient-to-r from-jade via-sky to-vermilion bg-clip-text text-transparent">
                  английского
                </span>{' '}
                и китайского
              </h1>
              <p className="mt-6 max-w-xl text-xl text-mist">
                МАОУ СОШ №&nbsp;20, г.&nbsp;Южно-Сахалинск. Учитель английского и китайского языков. В&nbsp;профессии с&nbsp;{careerSince}&nbsp;г.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a className="btn-primary" href="#portrait">
                  Обо мне
                </a>
                <a className="btn-ghost" href="#students">
                  Работы учеников
                </a>
              </div>
            </Reveal>

            <Reveal className="col-span-12 lg:col-span-5" delay={0.08}>
              <div className="glass-panel overflow-hidden p-2">
                <motion.img
                  src={asset('assets/tutor-hero-sm.jpg')}
                  alt="Валерия — учитель иностранных языков"
                  className="aspect-[4/5] w-full rounded-xl object-cover"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  loading="eager"
                  fetchPriority="high"
                  width={1280}
                  height={960}
                />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20 md:px-8" aria-label="Ключевые факты">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
            <Reveal className="bento-cell col-span-2 row-span-2">
              <Languages className="mb-4 text-jade" size={28} strokeWidth={1.5} />
              <h2 className="font-display text-2xl font-semibold">Два языка — одна сцена</h2>
              <p className="mt-3 text-mist">Коммуникативный подход, проекты EN + 中文, межкультурные праздники и Speaking Club.</p>
            </Reveal>
            <Reveal className="bento-cell" delay={0.05}>
              <p className="eyebrow">С {careerSince} г.</p>
              <p className="mt-2 font-display text-3xl font-bold text-gold">{careerYears}</p>
              <p className="text-sm text-mist">{careerYears === 1 ? 'год' : careerYears < 5 ? 'года' : 'лет'} в профессии</p>
            </Reveal>
            <Reveal className="bento-cell" delay={0.1}>
              <GraduationCap className="text-vermilion" size={24} />
              <p className="mt-3 font-display text-lg">МАОУ СОШ № 20</p>
            </Reveal>
            <Reveal className="bento-cell col-span-2" delay={0.12}>
              <Sparkles className="text-gold" size={22} />
              <p className="mt-3 font-mono text-xs uppercase tracking-widest text-mist">Фокус</p>
              <p className="font-display text-xl">Олимпиады · мониторинг · мотивация к речи</p>
            </Reveal>
          </div>
        </section>

        <section id="portrait" className="border-t border-white/10 py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 md:grid-cols-2 md:px-8">
            <Reveal>
              <div className="glass-panel overflow-hidden">
                <img src={asset('assets/tutor-portrait.jpg')} alt="Портрет" className="w-full object-cover" loading="lazy" width={800} height={1067} />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="eyebrow">Обо мне</p>
              <h2 className="mt-2 font-display text-4xl font-semibold">Дубровина Валерия Вячеславовна</h2>
              <dl className="mt-8 space-y-4 font-mono text-sm text-mist">
                <p className="mt-2 font-mono text-xs text-mist">
                  Портфолио ведётся с {portfolioMeta.portfolioSince} · адрес: {portfolioMeta.address}
                </p>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt>Предметы</dt>
                  <dd className="text-parchment">Английский · 中文</dd>
                </div>
                <div className="flex flex-col gap-1 border-b border-white/10 pb-3 sm:flex-row sm:justify-between">
                  <dt>Направления</dt>
                  <dd className="text-right text-parchment">{workDirections.join(' · ')}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt>Школа</dt>
                  <dd className="text-right text-parchment">МАОУ СОШ № 20, Южно-Сахалинск</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt>Стаж</dt>
                  <dd className="text-right text-parchment">
                    с {careerSince} г. ({careerYears} {careerYears < 5 ? 'года' : 'лет'})
                  </dd>
                </div>
                {educationProfile.map((ed) => (
                  <div key={ed.level} className="flex flex-col gap-2 border-b border-white/10 pb-3 sm:flex-row sm:justify-between sm:gap-4">
                    <dt>{ed.level}</dt>
                    <dd className="text-parchment sm:max-w-[20rem] sm:text-right">
                      {ed.place}
                      {ed.detail ? ` · ${ed.detail}` : ''}
                    </dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4">
                  <dt>Начало карьеры</dt>
                  <dd className="text-right text-parchment">МБОУ «СОШ пгт. Южно-Курильск»</dd>
                </div>
              </dl>
              <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full min-w-[28rem] text-left font-mono text-xs">
                  <thead className="border-b border-white/10 bg-white/[0.04] text-mist">
                    <tr>
                      <th className="px-4 py-3 font-normal">Период</th>
                      <th className="px-4 py-3 font-normal">Место работы</th>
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
              <PortfolioMap />
              <div className="glass-panel mt-8 p-6">
                <h3 className="font-display text-lg">Методическая тема</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{methodTheme}</p>
              </div>
              <p className="mt-6 text-mist leading-relaxed">
                Системно-деятельный и коммуникативный подход: устная речь, цифровые ресурсы, презентации и интерактив на уроке, проектная
                работа. Дифференциация: олимпиадный трек и пошаговые опоры в одном классе.
              </p>
              <SkillChips />
            </Reveal>
          </div>
        </section>

        <section id="method" className="border-t border-white/10 bg-white/[0.02] py-20">
          <div className="mx-auto min-w-0 max-w-6xl px-5 md:px-8">
            <Reveal>
              <p className="eyebrow">Методика</p>
              <h2 className="mt-2 font-display text-4xl font-semibold">Как я работаю и делюсь опытом</h2>
              <p className="mt-4 max-w-2xl text-mist">
                Объединения коллег, открытые уроки, выступления, публикации, участие в конкурсах.
              </p>
            </Reveal>
            <MethodTabs />
          </div>
        </section>

        <PublicationsSection />

        <section id="projects" className="py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal>
              <p className="eyebrow">Проекты</p>
              <h2 className="mt-2 font-display text-4xl font-semibold">Проектная деятельность</h2>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.06}>
                  <article className={`bento-cell flex h-full flex-col ${p.id === 'language-bridge' ? 'border-jade/30 bg-jade/5' : ''}`}>
                    <h3 className="font-display text-xl">{p.title}</h3>
                    <p className="mt-3 flex-1 text-sm text-mist">{p.text}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.modalId && (
                        <button
                          type="button"
                          className="btn-ghost text-sm !py-2 !px-4"
                          onClick={() => setProjectModalId(p.modalId)}
                        >
                          Подробнее
                        </button>
                      )}
                      {p.href && (
                        <a
                          className="doc-chip"
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          PDF →
                        </a>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <MediaGallery />

        <section id="upbringing" className="border-y border-white/10 bg-white/[0.02] py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal>
              <p className="eyebrow">Воспитание</p>
              <h2 className="mt-2 font-display text-3xl font-semibold">Воспитательная работа</h2>
            </Reveal>
            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              <ul className="space-y-4 lg:col-span-2">
                {upbringingTimeline.map((item) => (
                  <li key={item.title} className="glass-panel grid gap-3 p-6 md:grid-cols-[6rem_1fr]">
                    <span className="font-mono text-xs uppercase tracking-widest text-gold">{item.time}</span>
                    <div>
                      <h3 className="font-display text-lg">{item.title}</h3>
                      <p className="mt-2 text-sm text-mist">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <aside className="glass-panel h-fit p-8">
                <h3 className="font-display text-xl">Работа с родителями</h3>
                <ul className="mt-4 space-y-2 text-sm text-mist">
                  <li>· Родительские собрания</li>
                  <li>· Индивидуальные консультации</li>
                  <li>· Чат / дневник успеваемости</li>
                </ul>
              </aside>
            </div>
          </div>
        </section>

        <section id="students" className="py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal>
              <p className="eyebrow">Результаты</p>
              <h2 className="mt-2 max-w-2xl font-display text-4xl font-semibold">Галерея достижений учеников</h2>
              <p className="mt-4 max-w-xl text-mist">
                Работы, олимпиадные баллы, грамоты классов и дипломы учеников — отдельно от документов педагога.
              </p>
            </Reveal>
            <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {studentAchievements.map((s, i) => (
                <Reveal key={`${s.name}-${s.src}`} delay={i * 0.06}>
                  <motion.article className="glass-panel-hover group overflow-hidden" whileHover={{ scale: 1.02 }}>
                    <motion.a href={s.src} target="_blank" rel="noopener noreferrer" className="block">
                      <div className="relative aspect-[3/4] overflow-hidden bg-ink/30">
                        <img
                          src={s.preview || s.src}
                          alt={s.name}
                          className="h-full w-full object-contain object-center transition duration-700 group-hover:scale-[1.02]"
                          loading="lazy"
                        />
                        {s.kind === 'pdf' && (
                          <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-ink/85 px-2.5 py-1 font-mono text-[0.65rem] text-gold backdrop-blur">
                            PDF
                          </span>
                        )}
                        {typeof s.score === 'number' && (
                          <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-3 py-1 font-mono text-xs text-gold backdrop-blur">
                            {s.score} б.
                          </span>
                        )}
                      </div>
                      <div className="p-4">
                        <p className="font-display text-sm leading-snug">{s.name}</p>
                        {s.subtitle && <p className="mt-1 text-xs text-mist">{s.subtitle}</p>}
                      </div>
                    </motion.a>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="results" className="border-y border-white/10 py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal>
              <h2 className="font-display text-3xl font-semibold">Цифры портфолио</h2>
              <p className="mt-3 text-mist">Только подтверждённые материалы: публикации, Инфоурок, работы учеников.</p>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.05}>
                  <StatCounter value={s.value} suffix={s.suffix} label={s.label} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="health" className="py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal>
              <p className="eyebrow">Здоровье</p>
              <h2 className="mt-2 font-display text-3xl font-semibold">Здоровьесберегающие технологии</h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {healthCards.map((card, i) => (
                <Reveal key={card.title} delay={i * 0.06}>
                  <article className="bento-cell">
                    <Heart className="mb-3 text-jade" size={20} />
                    <h3 className="font-display text-lg">{card.title}</h3>
                    <p className="mt-3 text-sm text-mist">{card.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="docs" className="border-t border-white/10 bg-white/[0.02] py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal>
              <p className="eyebrow">Материалы</p>
              <h2 className="mt-2 font-display text-4xl font-semibold">Сертификаты и документы</h2>
              <p className="mt-3 max-w-2xl text-mist">
                Документы педагога: ПК, приказы, справки. Грамоты и дипломы учеников — в разделе «Ученики».
              </p>
            </Reveal>
            <ul className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03]">
              {documents.map((doc, i) => (
                <Reveal key={doc.href} delay={i * 0.04}>
                  <li>
                    <a
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col gap-2 px-5 py-5 transition hover:bg-white/[0.04] md:flex-row md:items-center md:justify-between md:px-8"
                    >
                      <span className="min-w-0 break-words font-display text-lg group-hover:text-jade">{doc.title}</span>
                      <span className="flex items-center gap-4 font-mono text-xs text-mist">
                        <span>{doc.topic}</span>
                        <span className="rounded-full border border-white/15 px-2 py-0.5">{doc.format}</span>
                        <ArrowUpRight size={16} className="text-gold transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </a>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="pb-24 pt-8">
          <Reveal className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="glass-panel flex flex-col items-start justify-between gap-8 p-10 md:flex-row md:items-center">
              <div>
                <h2 className="font-display text-3xl font-semibold">Связаться</h2>
                <p className="mt-3 text-mist">Коллеги, родители, кураторы проектов.</p>
                <p className="mt-3 font-mono text-xs text-mist">{portfolioMeta.address}</p>
                <a href="mailto:lerka_gaidysh@list.ru" className="mt-4 inline-block font-mono text-jade hover:underline">
                  lerka_gaidysh@list.ru
                </a>
              </div>
              <a className="btn-primary" href="#portrait">
                Портфолио педагога
              </a>
            </div>
          </Reveal>
        </section>

        <section id="needs" className="border-t border-white/10 bg-white/[0.02] py-16" aria-label="Дополнение портфолио">
          <motion.div
            className="mx-auto max-w-3xl px-5 md:px-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="eyebrow">Для полноты</p>
            <h2 className="mt-2 font-display text-2xl font-semibold">Что можно ещё добавить</h2>
            <p className="mt-3 text-sm text-mist">
              Сравнение с портфолио коллеги на Netfolio: пришлите материалы — внесём без смены оформления сайта.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-mist">
              {contentNeeds.map((item) => (
                <li key={item} className="flex gap-2 border-b border-white/10 pb-2 last:border-0">
                  <span className="text-gold">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10">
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