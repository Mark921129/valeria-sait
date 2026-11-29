import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Type, X } from 'lucide-react';
import { useFontTheme } from '../context/FontTheme';

export function FontThemePicker() {
  const { theme, themes, setTheme } = useFontTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            className="w-[min(92vw,340px)] rounded-2xl border border-white/15 bg-ink/92 p-4 shadow-lift backdrop-blur-xl"
            role="dialog"
            aria-label="Выбор шрифта"
          >
            <div className="mb-3 flex items-start justify-between gap-2">
              <div>
                <p className="eyebrow">Типографика</p>
                <p className="font-display text-sm text-parchment">Выберите один из трёх вариантов</p>
              </div>
              <button
                type="button"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15"
                onClick={() => setOpen(false)}
                aria-label="Закрыть"
              >
                <X size={16} />
              </button>
            </div>
            <ul className="space-y-2">
              {themes.map((t) => {
                const on = t.id === theme.id;
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => setTheme(t.id)}
                      className={`w-full rounded-xl border p-3 text-left transition ${
                        on ? 'border-jade/50 bg-jade/10' : 'border-white/10 bg-white/[0.03] hover:border-white/20'
                      }`}
                      style={{
                        fontFamily: t.body,
                      }}
                    >
                      <motion.div
                        className="flex items-center justify-between gap-2"
                        style={{ fontFamily: t.display }}
                        layout
                      >
                        <span className="text-lg font-semibold">
                          {t.label} · {t.name}
                        </span>
                        {on && <Check className="text-jade" size={18} />}
                      </motion.div>
                      <p className="mt-1 text-xs text-mist">{t.description}</p>
                      <p className="mt-2 text-base" style={{ fontFamily: t.display }}>
                        {t.sample}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/85 px-4 py-2.5 font-mono text-[0.68rem] uppercase tracking-wider text-parchment shadow-glass backdrop-blur-xl transition hover:border-jade/40"
        aria-expanded={open}
      >
        <Type size={16} className="text-gold" />
        Шрифт · {theme.label}
      </button>
    </div>
  );
}