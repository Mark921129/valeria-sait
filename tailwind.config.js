/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './index.dev.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1a2634',
        parchment: '#1a2634',
        mist: '#5a6578',
        jade: '#2f7a8a',
        vermilion: '#c7513d',
        gold: '#b8860b',
        coral: '#d9744a',
        sky: '#4a8cb8',
        plum: '#3d5a80',
        glass: 'rgba(255, 255, 255, 0.82)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      backdropBlur: {
        glass: '16px',
      },
      boxShadow: {
        glass: '0 8px 28px rgba(61, 90, 128, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
        lift: '0 16px 40px rgba(61, 90, 128, 0.16)',
      },
    },
  },
  plugins: [],
};