import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Languages, Sparkles } from 'lucide-react';
import {
  careerSince,
  careerYears,
  educationGallery,
  educationProfile,
  portfolioMeta,
  studentAchievements,
} from '../data/content';
import { PORTFOLIO_INDEX } from '../lib/routes';
import { GalleryGrid } from '../components/GalleryGrid';
import { Reveal } from '../components/Reveal';

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export function HomePage({ onSectionChange }) {
  useEffect(() => {
    const ids = ['top', 'portrait', 'education', 'students', 'contact'];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) onSectionChange?.(visible[0].target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5] }
    );
    sections.forEach((s) => io.observe(s));
    onSectionChange?.('top');
    return () => io.disconnect();
  }, [onSectionChange]);

  return (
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
              <Link className="btn-primary" to={PORTFOLIO_INDEX}>
                Портфолио педагога
              </Link>
              <a className="btn-ghost" href="#education">
                Диплом и образование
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

      <section id="portrait" className="section-y border-t border-slate-300/40">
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
            <a className="btn-primary mt-5 inline-flex" href="#education">
              Диплом и образование
            </a>
            <Link className="btn-ghost mt-3 inline-flex" to={PORTFOLIO_INDEX}>
              Открыть портфолио
            </Link>
          </Reveal>
        </div>
      </section>

      <section id="education" className="section-y border-t border-slate-300/40">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="eyebrow">Образование</p>
            <h2 className="mt-1 font-display text-3xl font-semibold md:text-4xl">Диплом и высшее образование</h2>
            <p className="mt-2 max-w-2xl text-sm text-mist md:text-base">
              Бакалавриат (Мининский университет) и магистратура в процессе — со сканами, как в разделе «Общие сведения» портфолио.
            </p>
          </Reveal>
          <Reveal delay={0.06} className="mt-6">
            <div className="glass-panel p-5 md:p-6">
              <dl className="space-y-4 text-sm">
                {educationProfile.map((ed) => (
                  <div key={ed.level} className="border-b border-slate-300/40 pb-4 last:border-0 last:pb-0">
                    <dt className="font-mono text-xs uppercase tracking-widest text-gold">{ed.level}</dt>
                    <dd className="mt-1 text-parchment">{ed.place}</dd>
                    {ed.detail && <dd className="mt-1 text-mist">{ed.detail}</dd>}
                    {(ed.href || ed.pdf) && (
                      <dd className="mt-2 flex flex-wrap gap-3 font-mono text-xs">
                        {ed.href && (
                          <a href={ed.href} target="_blank" rel="noopener noreferrer" className="text-jade hover:underline">
                            Скан диплома (JPG) →
                          </a>
                        )}
                        {ed.pdf && (
                          <a href={ed.pdf} target="_blank" rel="noopener noreferrer" className="text-jade hover:underline">
                            Копия диплома (PDF) →
                          </a>
                        )}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
              <div className="mt-6 max-w-md">
                <GalleryGrid items={educationGallery} columns="grid-cols-1" />
              </div>
              <Link to="/portfolio/overview" className="mt-4 inline-block text-sm text-jade hover:underline">
                Портфолио · общие сведения (полный раздел) →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="students" className="section-y border-t border-slate-300/40">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="eyebrow">Результаты</p>
            <h2 className="mt-1 max-w-2xl font-display text-3xl font-semibold md:text-4xl">Грамоты и достижения учеников</h2>
            <p className="mt-2 max-w-xl text-sm text-mist md:text-base">
              Олимпиадные работы, дипломы и сертификаты конкурсов (МАОУ СОШ № 20, Южно-Сахалинск) — отдельно от документов педагога.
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

      <section id="contact" className="section-y border-t border-slate-300/40 pb-14">
        <Reveal className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="glass-panel p-6 md:p-8">
            <h2 className="font-display text-3xl font-semibold">Связаться</h2>
            <p className="mt-3 text-mist">Коллеги, родители, кураторы проектов.</p>
            <p className="mt-3 font-mono text-xs text-mist">{portfolioMeta.address}</p>
            <a href="mailto:lerka_gaidysh@list.ru" className="mt-4 inline-block font-mono text-jade hover:underline">
              lerka_gaidysh@list.ru
            </a>
            <Link className="btn-primary mt-5 inline-flex" to={PORTFOLIO_INDEX}>
              Портфолио педагога
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}