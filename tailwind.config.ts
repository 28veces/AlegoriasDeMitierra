import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        rojo:    '#C0392B',
        'rojo-v':'#E74C3C',
        dorado:  '#C89B2A',
        'dor-b': '#F5C842',
        azul:    '#1B4F8A',
        'azul-r':'#2471A3',
        verde:   '#1B6B3A',
        'ver-s': '#27AE60',
        negro:   '#0A0A0A',
        'neg-s': '#141427',
        crema:   '#F5EDD8',
      },
      fontFamily: {
        display: ['"Abril Fatface"', 'cursive'],
        serif:   ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['Lora', 'Georgia', 'serif'],
      },
      animation: {
        float:        'float 3.5s ease-in-out infinite',
        'float-2':    'float 3.5s 0.6s ease-in-out infinite',
        'float-3':    'float 3.5s 1.1s ease-in-out infinite',
        shimmer:      'shimmer 5s linear infinite',
        'fade-up':    'fadeUp 0.9s ease both',
        'fade-left':  'fadeLeft 0.9s ease both',
        'fade-right': 'fadeRight 0.9s ease both',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-18px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-300% center' },
          '100%': { backgroundPosition: '300% center' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(55px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeLeft: {
          from: { opacity: '0', transform: 'translateX(-55px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        fadeRight: {
          from: { opacity: '0', transform: 'translateX(55px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(245,200,66,0.25)' },
          '50%':      { boxShadow: '0 0 60px rgba(245,200,66,0.75)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
