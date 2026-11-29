/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './index.dev.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#12111a',
        parchment: '#faf5ec',
        mist: '#d5cec4',
        jade: '#3fbf9a',
        vermilion: '#ee6b4d',
        gold: '#eebf3a',
        coral: '#ff8f7a',
        sky: '#5ec8e8',
        plum: '#b889e8',
        glass: 'rgba(255, 248, 240, 0.08)',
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