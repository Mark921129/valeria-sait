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

const navItemClass = (active) =>
  `group flex w-full items-center gap-3 rounded-xl border-0 bg-transparent px-3 py-2.5 text-left font-[inherit] text-inherit transition cursor-pointer ${
    active ? 'bg-jade/12 text-ink' : 'text-parchment hover:bg-slate-100/80'
  }`;

export function Header({ progress, activeSection, onHomeSectionSelect }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const pendingHomeSectionRef = useRef(null);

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

  /** Прокрутка строго после закрытия меню и снятия scroll-lock. */
  useEffect(() => {
    if (menuOpen || location.pathname !== '/') return undefined;
    const sectionId = pendingHomeSectionRef.current;
    if (!sectionId) return undefined;
    pendingHomeSectionRef.current = null;
    const id = window.setTimeout(() => scrollApi.scrollToSectionId(sectionId), 0);
    return () => window.clearTimeout(id);
  }, [menuOpen, location.pathname, location.hash]);

  const goHomeSection = (item) => {
    const sectionId = item.homeSection;
    if (!sectionId) return;
    pendingHomeSectionRef.current = sectionId;
    onHomeSectionSelect?.(item.id);
    setMenuOpen(false);

    if (location.pathname !== '/') {
      navigate({ pathname: '/', hash: sectionId });
      return;
    }

    navigate({ pathname: '/', hash: sectionId });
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
        <Link to="/" className="group flex shrink-0 items-center gap-3" onClick={() => setMenuOpen(false)}>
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
            className="surface-card flex w-full items-center justify-between gap-3 border-0 bg-transparent px-4 py-2.5 text-left transition hover:border-jade/45"
          >
            <span className="min-w-0 flex-1">
              <span className="block font-mono text-[0.6rem] uppercase tracking-[0.2em] text-mist">Навигация</span>
              <span className="block truncate font-display text-sm font-semibold text-parchment">
                {activeItem?.label || 'Обо мне'}
              </span>
            </span>
            <motion.span animate={{ rotate: menuOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0">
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
                className="v-scroll surface-card absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 max-h-[min(70vh,420px)] origin-top overflow-y-auto overscroll-contain shadow-lift backdrop-blur-xl"
                role="listbox"
                aria-label="Разделы сайта"
                data-lenis-prevent
                data-lenis-prevent-touch
                data-v-scroll
                style={{ WebkitOverflowScrolling: 'touch' }}
              >
                <ul className="m-0 list-none p-2">
                  {nav.map((item, i) => {
                    const Icon = navIcons[item.id] || LayoutGrid;
                    const on =
                      activeSection === item.id || (item.id === 'portrait' && activeSection === 'top');
                    const row = (
                      <>
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                            on
                              ? 'border-jade/45 bg-jade/12 text-jade'
                              : 'border-slate-300/60 bg-surface text-mist group-hover:text-ink'
                          }`}
                        >
                          <Icon size={17} strokeWidth={1.5} />
                        </span>
                        <span className="min-w-0 flex-1 truncate font-display text-[0.95rem] leading-none">
                          {item.label}
                        </span>
                        {on && (
                          <span
                            className="h-2 w-2 shrink-0 rounded-full bg-gold shadow-[0_0_12px_rgba(201,162,39,0.8)]"
                            aria-hidden
                          />
                        )}
                      </>
                    );
                    return (
                      <motion.li
                        key={item.id}
                        className="m-0 p-0"
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.025 }}
                      >
                        {item.path ? (
                          <Link
                            to={item.path}
                            role="option"
                            aria-selected={on}
                            onClick={() => setMenuOpen(false)}
                            className={navItemClass(on)}
                          >
                            {row}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            role="option"
                            aria-selected={on}
                            onClick={() => goHomeSection(item)}
                            className={navItemClass(on)}
                          >
                            {row}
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