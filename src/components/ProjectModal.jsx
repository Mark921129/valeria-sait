import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { projectModal } from '../data/content';

export function ProjectModal({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 z-[80] m-auto max-h-[min(90vh,640px)] w-[min(92vw,520px)] border border-white/15 bg-ink/95 p-0 text-parchment shadow-lift backdrop:bg-black/60 backdrop:backdrop-blur-md open:flex open:flex-col"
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
        className="overflow-y-auto p-8 pt-12"
      >
        <p className="eyebrow">Проект</p>
        <h2 className="mt-2 font-display text-3xl font-semibold">{projectModal.title}</h2>
        <p className="mt-4 text-mist leading-relaxed">{projectModal.body}</p>
        <ul className="mt-6 space-y-3">
          {projectModal.points.map((p) => (
            <li key={p} className="flex gap-3 text-sm text-mist">
              <span className="text-gold">—</span>
              {p}
            </li>
          ))}
        </ul>
        <a className="btn-primary mt-8 inline-flex" href="#docs" onClick={onClose}>
          Материалы проекта
        </a>
      </motion.div>
    </dialog>
  );
}