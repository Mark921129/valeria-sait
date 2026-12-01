import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Languages, Sparkles } from 'lucide-react';
import {
  careerSince,
  careerYears,
  contentNeeds,
  portfolioMeta,
  projectModals,
  studentAchievements,
} from './data/content';
import { Header } from './components/Header';
import { ContentModal } from './components/ContentModal';
import { PortfolioHub } from './components/PortfolioHub';
import { Reveal } from './components/Reveal';
import { ScrollControls } from './components/ScrollControls';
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
    const ids = ['top', 'portrait', 'portfolio', 'students', 'contact'];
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
        <section id="top" className="relative pt-24 pb-10 md:pt-28 md:pb-12">
          <div className="mx-auto grid max-w-6xl grid-cols-12 gap-5 px-5 md:px-8 lg:items-center">
            <Reveal className="col-span-12 lg:col-span-7">
              <p className="eyebrow mb-4">Личное портфолио · языки и культура</p>
              <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight lg:text-[4.25rem]">
                Учитель{' '}
                <span className="bg-gradient-to-r from-jade via-sky to-vermilion bg-clip-text text-transparent">
                  английского
                </span>{' '}
                и китайского
              </h1>
              <p className="mt-4 max-w-xl text-lg text-mist md:text-xl">
                МАОУ СОШ №&nbsp;20, г.&nbsp;Южно-Сахалинск. Учитель английского и китайского языков. В&nbsp;профессии с&nbsp;{careerSince}&nbsp;г.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a className="btn-primary" href="#portfolio">
                  Портфолио педагога
                </a>
                <a className="btn-ghost" href="#students">
                  Достижения учеников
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

        <section className="section-y mx-auto max-w-6xl px-5 md:px-8" aria-label="Ключевые факты">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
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

        <section id="portrait" className="section-y border-t border-white/10">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-5 md:grid-cols-2 md:gap-8 md:px-8">
            <Reveal>
              <div className="glass-panel mx-auto max-w-md overflow-hidden md:mx-0">
                <img
                  src={asset('assets/tutor-portrait.jpg')}
                  alt="Портрет"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                  width={800}
                  height={1067}
                />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="eyebrow">Обо мне</p>
              <h2 className="mt-1 font-display text-3xl font-semibold md:text-4xl">Дубровина Валерия Вячеславовна</h2>
              <p className="mt-4 text-mist leading-relaxed">
                Учитель английского и китайского языков, МАОУ СОШ № 20, Южно-Сахалинск. Стаж с {careerSince} г. ({careerYears}{' '}
                {careerYears < 5 ? 'года' : 'лет'}). Портфолио ведётся с {portfolioMeta.portfolioSince}.
              </p>
              <p className="mt-3 font-mono text-xs text-mist">{portfolioMeta.address}</p>
              <a className="btn-primary mt-5 inline-flex" href="#portfolio">
                Открыть портфолио
              </a>
            </Reveal>
          </div>
        </section>

        <PortfolioHub onOpenProject={setProjectModalId} />

        <section id="students" className="section-y border-t border-white/10">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal>
              <p className="eyebrow">Результаты</p>
              <h2 className="mt-1 max-w-2xl font-display text-3xl font-semibold md:text-4xl">Галерея достижений учеников</h2>
              <p className="mt-2 max-w-xl text-sm text-mist md:text-base">
                Работы, олимпиадные баллы, грамоты классов и дипломы учеников — отдельно от документов педагога.
              </p>
            </Reveal>
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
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
                      <div className="p-3">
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

        <section id="contact" className="section-y border-t border-white/10 pb-14">
          <Reveal className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="glass-panel flex flex-col gap-6 p-6 md:flex-row md:items-start md:justify-between md:gap-8 md:p-8">
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-3xl font-semibold">Связаться</h2>
                <p className="mt-3 text-mist">Коллеги, родители, кураторы проектов.</p>
                <p className="mt-3 font-mono text-xs text-mist">{portfolioMeta.address}</p>
                <a href="mailto:lerka_gaidysh@list.ru" className="mt-4 inline-block font-mono text-jade hover:underline">
                  lerka_gaidysh@list.ru
                </a>
                <a className="btn-primary mt-5 inline-flex" href="#portfolio">
                  Портфолио педагога
                </a>
              </div>
              <motion.div
                className="min-w-0 flex-1 border-t border-white/10 pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <p className="font-display text-lg font-semibold">Для полноты портфолио</p>
                <p className="mt-2 text-sm text-mist">Пришлите материалы — внесём без смены оформления сайта.</p>
                <ul className="mt-4 space-y-2 text-sm text-mist">
                  {contentNeeds.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-gold">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-white/10 py-6">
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