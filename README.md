# Портфолио — Дубровина Валерия

Личное портфолио учителя английского и китайского (EN · 中文).

**Сайты:**
- **Timeweb (основной):** https://mark921129-valeria-sait-1d60.twc1.net/
- **GitHub Pages:** https://mark921129.github.io/valeria-sait/

После правок всегда: `npm run deploy -- "что изменили"`

## Стек

- **Vite + React** — сборка и компоненты
- **Tailwind CSS** — glassmorphism, Swiss-сетка, типографика
- **Framer Motion** — reveal и табы методики
- **Lenis** — плавный скролл
- **Three.js** — орбитальный WebGL-фон (лёгкий, без тяжёлых GLB)
- **lucide-react** — иконки

## Локальная разработка

```bash
npm ci
npm run dev
```

Продакшен-сборка:

```bash
npm run build
```

Артефакт в `dist/` — его публикует GitHub Actions на Pages.

### Официальный хостинг (Timeweb)

В корне репозитория — `timeweb.json`: команда сборки и `VITE_BASE_PATH=/` для корня домена.  
В Actions также есть workflow **Build for Timeweb** — готовая папка `dist` как артефакт.

## Материалы

- Фото учеников и PDF: `public/assets/uploads/`
- Референсы дизайна: `DESIGN.md`
- Старая статическая версия (архив): `index.legacy.html`

## Репозиторий

https://github.com/Mark921129/valeria-sait