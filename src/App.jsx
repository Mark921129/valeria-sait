import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, Languages, Sparkles } from 'lucide-react';
import { documents, nav, studentWorks } from './data/content';
import { Header } from './components/Header';
import { Reveal } from './components/Reveal';
import { useLenis } from './hooks/useLenis';
import { useOrbitalWebGL } from './hooks/useOrbitalWebGL';

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export default function App() {
  const canvasRef = useRef(null);
  const [progress, setProgress] = useState(0);
  useLenis();
  useOrbitalWebGL(canvasRef);

  useEffect(() => {
    document.documentElement.classList.add('lenis');
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <canvas id="webgl-canvas" ref={canvasRef} aria-hidden />

      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-parchment focus:px-4 focus:py-2 focus:text-ink">
        К содержанию
      </a>

      <Header progress={progress} />

      <main id="main" className="relative">
        <section id="top" className="relative min-h-[92vh] pt-28 md:pt-32">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-12 md:px-8 md:gap-6">
            <Reveal className="md:col-span-7 md:pt-12">
              <p className="eyebrow mb-4">Личное портфолио · языки и культура</p>
              <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
                Учитель
                <span className="block text-jade">английского</span>
                и китайского
              </h1>
              <p className="mt-6 max-w-xl text-lg text-mist md:text-xl">
                МАОУ СОШ № 20 · Южно-Сахалинск. Уроки с воздухом, живой речью и проектами — без шаблонных презентаций.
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

            <Reveal className="md:col-span-5" delay={0.08}>
              <div className="glass-panel overflow-hidden p-2">
                <motion.img
                  src={asset('assets/tutor-hero-sm.jpg')}
                  alt="Валерия — учитель иностранных языков"
                  className="aspect-[4/5] w-full rounded-xl object-cover"
                  initial={{ scale: 1.06 }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <div className="grid gap-4 md:grid-cols-4 md:grid-rows-2">
            <Reveal className="bento-cell md:col-span-2 md:row-span-2">
              <Languages className="mb-4 text-jade" size={28} strokeWidth={1.5} />
              <h2 className="font-display text-2xl font-semibold">Два языка — одна сцена</h2>
              <p className="mt-3 text-mist">Коммуникативный подход, проекты EN + 中文, межкультурные праздники и Speaking Club.</p>
            </Reveal>
            <Reveal className="bento-cell" delay={0.05}>
              <p className="eyebrow">С 2022</p>
              <p className="mt-2 font-display text-3xl font-bold text-gold">3+</p>
              <p className="text-sm text-mist">года в профессии</p>
            </Reveal>
            <Reveal className="bento-cell" delay={0.1}>
              <GraduationCap className="text-vermilion" size={24} />
              <p className="mt-3 font-display text-lg">МАОУ СОШ № 20</p>
            </Reveal>
            <Reveal className="bento-cell md:col-span-2" delay={0.12}>
              <Sparkles className="text-gold" size={22} />
              <p className="mt-3 font-mono text-xs uppercase tracking-widest text-mist">Фокус</p>
              <p className="font-display text-xl">Олимпиады · мониторинг · мотивация к речи</p>
            </Reveal>
          </div>
        </section>

        <section id="portrait" className="border-t border-white/10 py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:px-8">
            <Reveal>
              <div className="glass-panel overflow-hidden">
                <img src={asset('assets/tutor-portrait.jpg')} alt="Портрет" className="w-full object-cover" loading="lazy" />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="eyebrow">Обо мне</p>
              <h2 className="mt-2 font-display text-4xl font-semibold">Дубровина Валерия Вячеславовна</h2>
              <dl className="mt-8 space-y-4 font-mono text-sm text-mist">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt>Предметы</dt>
                  <dd className="text-parchment">Английский · 中文</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt>Школа</dt>
                  <dd className="text-right text-parchment">МАОУ СОШ № 20, Южно-Сахалинск</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Стаж</dt>
                  <dd className="text-right text-parchment">с 2022 · опыт Южно-Курильск</dd>
                </div>
              </dl>
              <p className="mt-8 text-mist leading-relaxed">
                Верю в урок как диалог культур: чёткая структура, тёплая атмосфера и микро-победы, которые видит класс на стене и в портфолио.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="method" className="py-20">
          <motion.div
            id="students"
            className="mx-auto max-w-6xl px-5 md:px-8"
            initial={false}
          >
            <Reveal>
              <p className="eyebrow">Результаты</p>
              <h2 className="mt-2 max-w-2xl font-display text-4xl font-semibold">Галерея достижений учеников</h2>
              <p className="mt-4 max-w-xl text-mist">Загружены реальные материалы с диска «Сайт Леры» — дипломные работы и оценки.</p>
            </Reveal>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {studentWorks.map((s, i) => (
                <Reveal key={s.name} delay={i * 0.06}>
                  <motion.article
                    className="glass-panel-hover group overflow-hidden"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img src={s.src} alt={s.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                      <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-3 py-1 font-mono text-xs text-gold backdrop-blur">
                        {s.score} б.
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="font-display text-sm leading-snug">{s.name}</p>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="results" className="border-y border-white/10 bg-white/[0.02] py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal>
              <h2 className="font-display text-3xl font-semibold">Показатели и динамика</h2>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['92%', 'качество обученности'],
                ['100%', 'успеваемость'],
                ['18', 'призёров олимпиад'],
                ['4', 'года роста'],
              ].map(([n, label], i) => (
                <Reveal key={label} delay={i * 0.05}>
                  <div className="bento-cell text-center">
                    <p className="font-display text-4xl font-bold text-vermilion">{n}</p>
                    <p className="mt-2 text-sm text-mist">{label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="docs" className="py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal>
              <p className="eyebrow">Материалы</p>
              <h2 className="mt-2 font-display text-4xl font-semibold">Сертификаты и документы</h2>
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
                      <span className="font-display text-lg group-hover:text-jade">{doc.title}</span>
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
      </main>

      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-sm text-mist md:flex-row md:justify-between md:px-8">
          <p>Дубровина Валерия Вячеславовна · Учитель EN · 中文</p>
          <p className="font-mono text-xs">© {new Date().getFullYear()}</p>
        </div>
      </footer>
    </>
  );
}