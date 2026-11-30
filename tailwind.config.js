/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF1E4',
        canvas: '#FFF6EF',
        line: '#F0D8C4',
        muted: '#8A6B57',
        ink: '#5A2200',
        ember: '#5A1F00',
        orange: {
          DEFAULT: '#FF7A1A',
          light: '#FFB020',
          soft: '#FFE6D1',
          deep: '#6E2600',
          dark: '#A84300',
          mid: '#E86200',
          bright: '#FF9A3D',
          wash: '#FFD9B8',
          haze: '#FFF0E2',
        },
        teal: '#0F9A86',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Noto Sans Devanagari', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Noto Sans Devanagari', 'sans-serif'],
        dev: ['Noto Sans Devanagari', 'Plus Jakarta Sans', 'sans-serif'],
      },
      borderRadius: { '4xl': '2rem' },
      boxShadow: {
        glow: '0 18px 60px -18px rgba(255,122,26,.55)',
        soft: '0 12px 40px -18px rgba(90,34,0,.35)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        ring: { '0%': { transform: 'scale(.8)', opacity: '.7' }, '100%': { transform: 'scale(1.9)', opacity: '0' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        flicker: { '0%,100%': { opacity: '1' }, '45%': { opacity: '.25' }, '55%': { opacity: '.9' } },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        ring: 'ring 2.4s ease-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        flicker: 'flicker 1.6s steps(2,end) infinite',
      },
    },
  },
  plugins: [],
}
