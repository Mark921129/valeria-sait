import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { methodTabs } from '../data/content';
import { HorizontalScroll } from './HorizontalScroll';
import { Reveal } from './Reveal';

export function MethodTabs({ embedded = false }) {
  const [active, setActive] = useState(methodTabs[0].id);
  const panel = methodTabs.find((t) => t.id === active);

  return (
    <div className={`min-w-0 ${embedded ? 'mt-0' : 'mt-12'}`}>
      <HorizontalScroll ariaLabel="Подразделы методики">
        <div className="flex flex-nowrap gap-2 pr-4" role="tablist" aria-label="Подразделы методики">
          {methodTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active === tab.id}
              onClick={() => setActive(tab.id)}
              className={`shrink-0 snap-start rounded-full border px-4 py-2 font-mono text-[0.68rem] uppercase tracking-wider transition ${
                active === tab.id
                  ? 'border-jade/50 bg-jade/15 text-parchment'
                  : 'border-slate-400/45 bg-surface/80 text-mist hover:border-jade/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </HorizontalScroll>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          role="tabpanel"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 min-w-0"
        >
          {panel.items && (
            <ul className="space-y-3">
              {panel.items.map((item) => (
                <li key={item.title} className="glass-panel grid gap-3 p-4 md:grid-cols-[6.5rem_1fr] md:p-5">
                  <time className="font-mono text-xs uppercase tracking-widest text-gold">{item.time}</time>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl">{item.title}</h3>
                    <p className="mt-2 text-mist">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {panel.cards && (
            <div className="grid gap-4 md:grid-cols-2">
              {panel.cards.map((card, i) => (
                <Reveal key={card.title} delay={i * 0.06}>
                  <article className="bento-cell flex h-full flex-col overflow-hidden">
                    {card.scan && (
                      <a
                        href={card.scan}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mb-4 -mx-2 -mt-2 block overflow-hidden rounded-xl border border-slate-400/40"
                      >
                        <img src={card.scan} alt="" className="h-36 w-full object-cover object-top" loading="lazy" />
                      </a>
                    )}
                    <p className="eyebrow">{card.meta}</p>
                    <h3 className="mt-2 font-display text-lg">{card.title}</h3>
                    <p className="mt-3 flex-1 text-sm text-mist">{card.text}</p>
                    {card.href && (
                      <a
                        href={card.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="doc-chip mt-4 inline-flex w-fit max-w-full gap-2"
                      >
                        Открыть на Инфоурок
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {panel.list && (
            <div className="glass-panel min-w-0 p-8">
              <ul className="space-y-3">
                {panel.list.map((line) => (
                  <li key={line} className="flex gap-3 text-sm text-mist">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-jade" aria-hidden />
                    <span className="min-w-0 break-words">{line}</span>
                  </li>
                ))}
              </ul>
              <Link className="doc-chip mt-6" to="/portfolio/copies">
                Все файлы в материалах →
              </Link>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}