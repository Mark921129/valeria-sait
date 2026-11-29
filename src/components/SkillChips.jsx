import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { skillTopics } from '../data/content';

export function SkillChips() {
  const [activeId, setActiveId] = useState(null);
  const active = skillTopics.find((t) => t.id === activeId);

  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-2" role="list">
        {skillTopics.map((topic) => {
          const isOpen = activeId === topic.id;
          return (
            <button
              key={topic.id}
              type="button"
              role="listitem"
              aria-expanded={isOpen}
              aria-controls={isOpen ? `skill-panel-${topic.id}` : undefined}
              onClick={() => setActiveId(isOpen ? null : topic.id)}
              className={`rounded-full border px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-wider transition ${
                isOpen
                  ? 'border-jade/50 bg-jade/15 text-parchment'
                  : 'border-white/15 text-mist hover:border-jade/35 hover:text-parchment'
              }`}
            >
              {topic.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {active && (
          <motion.div
            key={active.id}
            id={`skill-panel-${active.id}`}
            role="region"
            aria-label={active.label}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="glass-panel mt-4 p-6">
              <h3 className="font-display text-xl">{active.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{active.body}</p>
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
                <div className="mt-5 flex flex-wrap gap-3">
                  {active.links.map((link) => (
                    <a
                      key={link.href + link.label}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="doc-chip gap-2"
                    >
                      {link.label}
                      {link.external && <ArrowUpRight size={14} />}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}