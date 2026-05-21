/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{vue,js,ts,jsx,tsx}',
    './nuxt.config.{js,ts}'
  ],
  theme: {
    extend: {
      colors: {
        primario: '#F5A623',
        secundario: '#2ECC71',
        acento: '#E91E8C',
        fondo: '#0A0A0A',
        superficie: '#141414',
        texto: '#F0EAD6',
        'superficie-2': '#1E1E1E',
        'primario-dark': '#D4891A',
        'secundario-dark': '#27AE60',
        'acento-dark': '#C2185B',
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-folklor': 'linear-gradient(135deg, #F5A623 0%, #E91E8C 50%, #2ECC71 100%)',
        'gradient-dark': 'linear-gradient(180deg, rgba(10,10,10,0) 0%, rgba(10,10,10,0.9) 100%)',
        'gradient-overlay': 'linear-gradient(180deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.85) 100%)',
      },
      boxShadow: {
        'golden': '0 0 25px rgba(245, 166, 35, 0.4)',
        'golden-lg': '0 0 50px rgba(245, 166, 35, 0.3)',
        'acento': '0 0 25px rgba(233, 30, 140, 0.4)',
        'verde': '0 0 25px rgba(46, 204, 113, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
}
