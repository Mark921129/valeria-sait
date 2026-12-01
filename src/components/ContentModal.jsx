import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { scrollApi } from '../lib/scrollApi';

export function ContentModal({ open, onClose, content }) {
  const navigate = useNavigate();
  const dialogRef = useRef(null);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  if (!content) return null;

  const goHash = (href) => {
    onClose();
    requestAnimationFrame(() => scrollApi.scrollTo(href));
  };

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 z-[80] m-auto max-h-[min(90vh,680px)] w-[min(92vw,540px)] border border-slate-300/50 bg-white/96 p-0 text-parchment shadow-lift backdrop:bg-slate-900/40 backdrop:backdrop-blur-md open:flex open:flex-col"
      onClose={onClose}
    >
      <form method="dialog" className="absolute right-4 top-4 z-10">
        <button
          type="submit"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-jade/40"
          aria-label="Закрыть"
        >
          <X size={18} />
        </button>
      </form>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-y-auto overscroll-contain p-8 pt-12"
        data-lenis-prevent
        data-lenis-prevent-touch
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        <p className="eyebrow">{content.eyebrow || 'Подробнее'}</p>
        <h2 className="mt-2 font-display text-3xl font-semibold">{content.title}</h2>
        <p className="mt-4 text-mist leading-relaxed">{content.body}</p>
        {content.points?.length > 0 && (
          <ul className="mt-6 space-y-3">
            {content.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm text-mist">
                <span className="text-gold">—</span>
                {p}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          {content.href && (
            <a
              className="btn-primary inline-flex gap-2"
              href={content.href}
              target={content.external ? '_blank' : undefined}
              rel={content.external ? 'noopener noreferrer' : undefined}
              onClick={content.external ? undefined : (e) => { e.preventDefault(); goHash(content.href); }}
            >
              {content.cta || 'Материалы'}
              {content.external && <ArrowUpRight size={16} />}
            </a>
          )}
          {content.secondaryHref && (
            <a
              className="btn-ghost inline-flex"
              href={content.secondaryHref}
              onClick={(e) => {
                e.preventDefault();
                onClose();
                if (content.secondaryRoute) navigate(content.secondaryHref);
                else goHash(content.secondaryHref);
              }}
            >
              {content.secondaryCta || 'Смотреть в портфолио'}
            </a>
          )}
        </div>
      </motion.div>
    </dialog>
  );
}