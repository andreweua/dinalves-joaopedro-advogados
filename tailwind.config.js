/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './changelog.html',
    './privacidade.html',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          800: '#1b2a47',
          900: '#0f172a',
          950: '#090d1a',
        },
        gold: {
          300: '#edd59e',
          400: '#dfba73',
          500: '#c5a059',
          600: '#a37e38',
          700: '#7e5e22',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
