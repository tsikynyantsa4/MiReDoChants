/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        light: {
          bg: '#FFF8E1',
          surface: '#FFFFFF',
          primary: '#FFD54F',
          secondary: '#8D6E63',
          text: '#3E2723',
          textMuted: '#6D4C41',
        },
        dark: {
          bg: '#121212',
          surface: '#1E1E1E',
          primary: '#D4AF37',
          secondary: '#90CAF9',
          text: '#E0E0E0',
          textMuted: '#B0B0B0',
        },
      },
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
        serif: ['Roboto Slab', 'serif'],
      },
    },
  },
  plugins: [],
}
