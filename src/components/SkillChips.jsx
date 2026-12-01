import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolioPanel } from '../context/PortfolioPanel';
import { skillTopics } from '../data/content';
import { scrollApi } from '../lib/scrollApi';
import { HorizontalScroll } from './HorizontalScroll';

const chipStyles = {
  fgos: 'border-gold/40 bg-gold/10 hover:border-gold/70 hover:bg-gold/20',
  communicative: 'border-coral/40 bg-coral/10 hover:border-coral/70 hover:bg-coral/20',
  digital: 'border-sky/40 bg-sky/10 hover:border-sky/70 hover:bg-sky/20',
  infourok: 'border-jade/40 bg-jade/10 hover:border-jade/70 hover:bg-jade/20',
  spotlight: 'border-plum/40 bg-plum/10 hover:border-plum/70 hover:bg-plum/20',
};

const activeStyles = {
  fgos: 'border-gold bg-gold/25 text-parchment ring-2 ring-gold/35',
  communicative: 'border-coral bg-coral/25 text-parchment ring-2 ring-coral/35',
  digital: 'border-sky bg-sky/25 text-parchment ring-2 ring-sky/35',
  infourok: 'border-jade bg-jade/25 text-parchment ring-2 ring-jade/35',
  spotlight: 'border-plum bg-plum/25 text-parchment ring-2 ring-plum/35',
};

export function SkillChips() {
  const { openPortfolio } = usePortfolioPanel();
  const [activeId, setActiveId] = useState(null);
  const active = skillTopics.find((t) => t.id === activeId);

  const toggle = useCallback((id) => {
    setActiveId((prev) => (prev === id ? null : id));
  }, []);

  const onLinkClick = (e, href, external) => {
    if (external || !href.startsWith('#')) return;
    e.preventDefault();
    const id = href.slice(1);
    if (id.startsWith('portfolio')) {
      openPortfolio(id === 'portfolio' ? undefined : id);
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    scrollApi.scrollTo(el);
  };

  return (
    <div className="relative z-10 mt-0 min-w-0">
      <HorizontalScroll ariaLabel="Компетенции и методика">
        <div className="flex flex-nowrap gap-2 pr-6" role="list">
          {skillTopics.map((topic) => {
            const isOpen = activeId === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                role="listitem"
                aria-expanded={isOpen}
                aria-controls={`skill-panel-${topic.id}`}
                onClick={() => toggle(topic.id)}
                className={`snap-start shrink-0 touch-manipulation cursor-pointer rounded-full border px-3 py-2 font-mono text-[0.65rem] uppercase tracking-wider transition active:scale-[0.98] ${
                  isOpen ? activeStyles[topic.id] : chipStyles[topic.id]
                }`}
              >
                {topic.label}
              </button>
            );
          })}
        </div>
      </HorizontalScroll>

      <AnimatePresence mode="wait">
        {active && (
          <motion.div
            key={active.id}
            id={`skill-panel-${active.id}`}
            role="region"
            aria-label={active.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={`glass-panel mt-3 border-l-4 p-4 md:p-5 ${active.borderClass || 'border-l-jade'}`}>
              <h3 className="font-display text-lg text-parchment md:text-xl">{active.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{active.body}</p>
              {active.bullets?.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {active.bullets.map((line) => (
                    <li key={line} className="flex gap-3 text-sm text-mist">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                      {line}
                    </li>
                  ))}
                </ul>
              )}
              {active.links?.length > 0 && (
                <HorizontalScroll className="mt-5" ariaLabel="Ссылки по теме">
                  <div className="flex flex-nowrap gap-3 pr-6">
                  {active.links.map((link) => (
                    <a
                      key={link.href + link.label}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="doc-chip shrink-0 snap-start gap-2"
                      onClick={(e) => onLinkClick(e, link.href, link.external)}
                    >
                      {link.label}
                      {link.external && <ArrowUpRight size={14} />}
                    </a>
                  ))}
                  </div>
                </HorizontalScroll>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}