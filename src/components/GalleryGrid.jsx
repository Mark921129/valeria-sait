import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { Reveal } from './Reveal';

export function GalleryGrid({ items, columns = 'grid-cols-2 lg:grid-cols-3', containerClassName = '' }) {
  const [lightbox, setLightbox] = useState(null);

  if (!items?.length) return null;

  return (
    <>
      <div className={`grid gap-3 ${columns} ${containerClassName}`.trim()}>
        {items.map((item, i) => {
          // Document scans should fit fully inside cards to avoid cropping on any screen size.
          const fitContain = item.fit === 'contain' || item.layout === 'portrait';
          return (
          <Reveal key={item.title} delay={i * 0.04}>
            <button
              type="button"
              onClick={() => setLightbox(item)}
              className={`group glass-panel-hover w-full overflow-hidden text-left ${
                item.captionBelow ? 'flex flex-col' : 'relative'
              } ${item.cardClassName || ''}`}
            >
              <span
                className={`relative block w-full overflow-hidden ${
                  item.layout === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]'
                }`}
              >
                {item.thumb ? (
                  <img
                    src={item.thumb}
                    alt=""
                    className={`absolute inset-0 h-full w-full transition duration-500 group-hover:scale-105 ${
                      fitContain ? 'object-contain bg-ink/40 p-1' : 'object-cover'
                    }`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center bg-jade/10 font-mono text-xs text-mist">
                    PDF
                  </span>
                )}
                {!item.captionBelow && (
                  <>
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 p-4">
                      <span className="font-display text-sm leading-snug">{item.title}</span>
                    </span>
                  </>
                )}
                <ZoomIn className="absolute right-3 top-3 opacity-0 transition group-hover:opacity-100" size={18} />
              </span>
              {item.captionBelow && (
                <span className="border-t border-slate-300/30 bg-ink/60 px-3 py-3">
                  <span className="font-display text-sm leading-snug text-parchment">{item.title}</span>
                  {item.tag ? (
                    <span className="mt-1 block font-mono text-xs text-mist">{item.tag}</span>
                  ) : null}
                </span>
              )}
            </button>
          </Reveal>
          );
        })}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal
            aria-label={lightbox.title}
          >
            <button
              type="button"
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10"
              onClick={() => setLightbox(null)}
              aria-label="Закрыть"
            >
              <X size={20} />
            </button>
            <motion.div
              className="surface-card max-h-[90vh] max-w-5xl overflow-auto overscroll-contain shadow-lift"
              data-lenis-prevent
              data-lenis-prevent-touch
              style={{ WebkitOverflowScrolling: 'touch' }}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {lightbox.href.endsWith('.pdf') ? (
                <div className="p-6 text-center">
                  <p className="font-display text-xl">{lightbox.title}</p>
                  <a href={lightbox.href} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 inline-flex">
                    Открыть PDF
                  </a>
                </div>
              ) : (
                <img src={lightbox.href} alt={lightbox.title} className="max-h-[85vh] w-full object-contain" />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}