import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, ChevronDown, Home, LayoutGrid, Mail, School, Users } from 'lucide-react';
import { nav } from '../data/content';
import { lockPageScroll } from '../lib/scrollLock';
import { scrollApi } from '../lib/scrollApi';

const navIcons = {
  portrait: Home,
  education: School,
  portfolio: Briefcase,
  students: Users,
  contact: Mail,
};

const navHints = {
  portrait: 'Фото и кратко о педагоге',
  education: 'Диплом бакалавра и вузы',
  portfolio: 'Разделы портфолио',
  students: 'Олимпиады, грамоты, Junior Jack',
  contact: 'Почта и адрес',
};

export function Header({ progress, activeSection, onHomeSectionSelect }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const listRef = useRef(null);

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
    if (!menuOpen) return undefined;
    return lockPageScroll();
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onPointerDown = (e) => {
      if (menuRef.current?.contains(e.target)) return;
      setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  const goHomeSection = (item) => {
    const sectionId = item.homeSection;
    if (!sectionId) return;
    setMenuOpen(false);
    onHomeSectionSelect?.(sectionId);

    if (location.pathname !== '/') {
      navigate({ pathname: '/', hash: sectionId });
      return;
    }

    navigate({ pathname: '/', hash: sectionId });
    scrollApi.scrollToSectionId(sectionId);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${
        scrolled || menuOpen
          ? 'border-b border-slate-400/55 bg-surface/95 backdrop-blur-xl shadow-glass'
          : 'border-b border-slate-400/35 bg-surface/80 backdrop-blur-md'
      }`}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-jade via-vermilion to-plum"
        style={{ transform: `scaleX(${progress})`, transformOrigin: 'left' }}
        aria-hidden
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 md:px-8">
        <Link to="/" className="group flex shrink-0 items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-jade/45 bg-gradient-to-br from-plum/35 to-vermilion/25 font-display text-lg text-gold shadow-[0_0_20px_rgba(0,245,212,0.25)] transition group-hover:border-sky/60">
            瓦
          </span>
          <span className="min-w-0">
            <span className="block font-display text-lg font-semibold tracking-tight">Валерия</span>
            <span className="block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist">EN · 中文</span>
          </span>
        </Link>

        <div className="relative min-w-0 flex-1 max-w-md" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-haspopup="listbox"
            className="surface-card flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition hover:border-jade/45"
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
              <ChevronDown size={18} className="shrink-0 text-gold" />
            </motion.span>
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                ref={listRef}
                initial={{ opacity: 0, y: -6, scaleY: 0.96 }}
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                exit={{ opacity: 0, y: -4, scaleY: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="v-scroll surface-card absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 max-h-[min(70vh,420px)] origin-top overflow-y-auto overscroll-contain shadow-lift backdrop-blur-xl"
                role="listbox"
                aria-label="Разделы сайта"
                data-lenis-prevent
                data-lenis-prevent-touch
                data-v-scroll
                style={{ WebkitOverflowScrolling: 'touch' }}
              >
                <ul className="p-2">
                  {nav.map((item, i) => {
                    const Icon = navIcons[item.id] || LayoutGrid;
                    const on =
                      activeSection === item.id || (item.id === 'portrait' && activeSection === 'top');
                    const linkClass = `group flex items-center gap-3 rounded-xl px-3 py-3 transition ${
                          on ? 'bg-jade/12 text-ink' : 'hover:bg-slate-100/80'
                    }`;
                    const inner = (
                      <>
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                              on ? 'border-jade/45 bg-jade/12 text-jade' : 'border-slate-300/60 bg-surface text-mist group-hover:text-ink'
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
                      </>
                    );
                    return (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                      >
                        {item.path ? (
                          <Link to={item.path} role="option" aria-selected={on} onClick={() => setMenuOpen(false)} className={linkClass}>
                            {inner}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            role="option"
                            aria-selected={on}
                            onClick={() => goHomeSection(item)}
                            className={`${linkClass} w-full`}
                          >
                            {inner}
                          </button>
                        )}
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}