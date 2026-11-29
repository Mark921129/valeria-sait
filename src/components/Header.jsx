import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { nav } from '../data/content';

export function Header({ progress, activeSection }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${
        scrolled ? 'border-b border-white/10 bg-ink/75 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-jade/60 to-transparent"
        style={{ transform: `scaleX(${progress})`, transformOrigin: 'left' }}
        aria-hidden
      />
      <div className="mx-auto flex h-[4.75rem] max-w-6xl items-center justify-between gap-6 px-5 md:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/5 font-display text-lg text-gold transition group-hover:border-jade/50">
            瓦
          </span>
          <span>
            <span className="block font-display text-lg font-semibold tracking-tight">Валерия</span>
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist">EN · 中文</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex" aria-label="Разделы">
          {nav.map((item) => {
            const on = activeSection === item.id || (item.id === 'portrait' && activeSection === 'top');
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={on ? 'location' : undefined}
                className={`rounded-full px-3 py-2 font-mono text-[0.65rem] uppercase tracking-wider transition ${
                  on ? 'bg-white/12 text-parchment' : 'text-mist hover:bg-white/10 hover:text-parchment'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/5 md:hidden"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-white/10 bg-ink/95 px-5 py-4 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="block rounded-xl px-4 py-3 font-display text-lg" onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </header>
  );
}