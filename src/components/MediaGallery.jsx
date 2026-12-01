import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { galleryItems } from '../data/content';
import { Reveal } from './Reveal';

export function MediaGallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
  <>
    <section id="gallery" className="border-t border-white/10 py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="eyebrow">Фото и материалы</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">Материальная база и фото с уроков</h2>
          <p className="mt-3 max-w-2xl text-sm text-mist">
            Кабинет, интерактив, сертификаты педагога. Нажмите на карточку, чтобы открыть в полном размере.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3">
          {galleryItems.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.04}>
              <button
                type="button"
                onClick={() => setLightbox(item)}
                className={`group glass-panel-hover relative w-full overflow-hidden text-left ${
                  item.layout === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]'
                }`}
              >
                {item.thumb ? (
                  <img
                    src={item.thumb}
                    alt=""
                    className={`absolute inset-0 h-full w-full transition duration-500 group-hover:scale-105 ${
                      item.layout === 'portrait' ? 'object-contain bg-ink/40 p-1' : 'object-cover'
                    }`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-jade/10 font-mono text-xs text-mist">
                    PDF
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-mono text-[0.65rem] uppercase tracking-wider text-gold">{item.tag}</p>
                  <p className="mt-1 font-display text-sm leading-snug">{item.title}</p>
                </div>
                <ZoomIn className="absolute right-3 top-3 opacity-0 transition group-hover:opacity-100" size={18} />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <AnimatePresence>
      {lightbox && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md"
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
            className="max-h-[90vh] max-w-5xl overflow-auto overscroll-contain rounded-2xl border border-white/15 bg-ink shadow-lift"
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