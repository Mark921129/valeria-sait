import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'portfolio-font-theme';

export const FONT_THEMES = [
  {
    id: 'editorial',
    label: 'Вариант 1',
    name: 'Editorial',
    description: 'Fraunces + Source Sans — журнальная элегантность',
    display: '"Fraunces", "Noto Sans SC", Georgia, serif',
    body: '"Source Sans 3", "Noto Sans SC", system-ui, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, monospace',
    sample: 'Культура языка',
  },
  {
    id: 'swiss',
    label: 'Вариант 2',
    name: 'Swiss Tech',
    description: 'Syne + Manrope — чёткая сетка, современный ритм',
    display: '"Syne", "Noto Sans SC", system-ui, sans-serif',
    body: '"Manrope", "Noto Sans SC", system-ui, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, monospace',
    sample: 'EN · 中文 · 2022',
  },
  {
    id: 'luxe',
    label: 'Вариант 3',
    name: 'Warm Luxe',
    description: 'Cormorant + Outfit — тёплый педагогический тон',
    display: '"Cormorant Garamond", "Noto Sans SC", Georgia, serif',
    body: '"Outfit", "Noto Sans SC", system-ui, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, monospace',
    sample: 'Учитель · СОШ № 20',
  },
];

const FontThemeContext = createContext(null);

function applyTheme(theme) {
  const root = document.documentElement;
  root.style.setProperty('--font-display', theme.display);
  root.style.setProperty('--font-body', theme.body);
  root.style.setProperty('--font-mono', theme.mono);
  root.dataset.fontTheme = theme.id;
}

export function FontThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || 'editorial';
    } catch {
      return 'editorial';
    }
  });

  const theme = useMemo(
    () => FONT_THEMES.find((t) => t.id === themeId) || FONT_THEMES[0],
    [themeId]
  );

  useEffect(() => {
    applyTheme(theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme.id);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const setTheme = (id) => setThemeId(id);

  return (
    <FontThemeContext.Provider value={{ theme, themes: FONT_THEMES, setTheme }}>
      {children}
    </FontThemeContext.Provider>
  );
}

export function useFontTheme() {
  return useContext(FontThemeContext);
}