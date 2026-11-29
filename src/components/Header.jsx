import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Camera,
  ChevronDown,
  FileText,
  GraduationCap,
  Home,
  LayoutGrid,
  Menu,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { nav } from '../data/content';

const navIcons = {
  portrait: Home,
  method: BookOpen,
  publications: FileText,
  projects: Sparkles,
  gallery: Camera,
  students: Users,
  docs: LayoutGrid,
  contact: GraduationCap,
};

const navHints = {
  portrait: 'ФИО, стаж, подход',
  method: 'МО, Инфоурок, открытые уроки',
  publications: 'Вестник науки',
  projects: 'Language Bridge, СТиЭМ',
  gallery: 'Фото с уроков и сертификаты',
  students: 'Работы и баллы',
  docs: 'PDF и сканы',
  contact: 'Почта и связь',
};

export function Header({ progress, activeSection }) {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);

  const activeItem =
    nav.find((n) => n.id === activeSection) ||
    (activeSection === 'top' ? nav[0] : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open || menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open, menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onClick);
    };
  }, [menuOpen]);

  const go = (id) => {
    setMenuOpen(false);
    setOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${
        scrolled || menuOpen ? 'border-b border-white/10 bg-ink/80 backdrop-blur-xl' : 'bg-ink/40 backdrop-blur-md'
      }`}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-jade/60 to-transparent"
        style={{ transform: `scaleX(${progress})`, transformOrigin: 'left' }}
        aria-hidden
      />
      <div className="mx-auto flex h-[4.75rem] max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <a href="#top" className="group flex shrink-0 items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/5 font-display text-lg text-gold transition group-hover:border-jade/50">
            瓦
          </span>
          <span className="hidden sm:block">
            <span className="block font-display text-lg font-semibold tracking-tight">Валерия</span>
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist">EN · 中文</span>
          </span>
        </a>

        <div className="relative hidden md:block" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-haspopup="listbox"
            className="flex min-w-[14.5rem] items-center justify-between gap-3 rounded-2xl border border-white/15 bg-gradient-to-br from-white/[0.08] to-white/[0.02] px-4 py-2.5 text-left shadow-glass transition hover:border-jade/35"
          >
            <span className="min-w-0">
              <span className="block font-mono text-[0.6rem] uppercase tracking-[0.2em] text-mist">
                Раздел портфолио
              </span>
              <span className="block truncate font-display text-sm font-semibold text-parchment">
                {activeItem?.label || 'Обо мне'}
              </span>
            </span>
            <motion.span animate={{ rotate: menuOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
              <ChevronDown size={18} className="text-gold" />
            </motion.span>
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6, scaleY: 0.96 }}
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                exit={{ opacity: 0, y: -4, scaleY: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 right-0 top-[calc(100%+0.5rem)] origin-top overflow-hidden rounded-2xl border border-white/15 bg-ink/95 shadow-lift backdrop-blur-xl"
                role="listbox"
                aria-label="Разделы сайта"
              >
                <ul className="max-h-[min(70vh,420px)] overflow-y-auto p-2">
                  {nav.map((item, i) => {
                    const Icon = navIcons[item.id] || LayoutGrid;
                    const on =
                      activeSection === item.id || (item.id === 'portrait' && activeSection === 'top');
                    return (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                      >
                        <a
                          href={`#${item.id}`}
                          role="option"
                          aria-selected={on}
                          onClick={() => go(item.id)}
                          className={`group flex items-center gap-3 rounded-xl px-3 py-3 transition ${
                            on ? 'bg-jade/15 text-parchment' : 'hover:bg-white/[0.06]'
                          }`}
                        >
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                              on ? 'border-jade/40 bg-jade/10 text-jade' : 'border-white/10 bg-white/5 text-mist group-hover:text-parchment'
                            }`}
                          >
                            <Icon size={18} strokeWidth={1.5} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-display text-base leading-tight">{item.label}</span>
                            <span className="block truncate font-mono text-[0.62rem] text-mist">
                              {navHints[item.id]}
                            </span>
                          </span>
                          {on && (
                            <span className="h-2 w-2 shrink-0 rounded-full bg-gold shadow-[0_0_12px_rgba(201,162,39,0.8)]" />
                          )}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/5 md:hidden"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <ul className="space-y-1 px-4 py-4">
              {nav.map((item, i) => {
                const Icon = navIcons[item.id] || LayoutGrid;
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 active:bg-white/10"
                    >
                      <Icon size={18} className="text-jade" />
                      <span className="font-display text-lg">{item.label}</span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}