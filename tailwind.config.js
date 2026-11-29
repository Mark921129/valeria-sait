/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './index.dev.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* Aurora */
        ink: '#0a0618',
        parchment: '#fff8f5',
        mist: '#c8bdd8',
        jade: '#00f5d4',
        vermilion: '#ff2d8a',
        gold: '#ffe566',
        coral: '#ff6b9d',
        sky: '#00bbf9',
        plum: '#7b2ff7',
        glass: 'rgba(140, 120, 255, 0.1)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      backdropBlur: {
        glass: '18px',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)',
        lift: '0 24px 48px rgba(0,0,0,0.45)',
      },
      animation: {
        'grid-pulse': 'grid-pulse 8s ease-in-out infinite',
      },
      keyframes: {
        'grid-pulse': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.55' },
        },
      },
    },
  },
  plugins: [],
};