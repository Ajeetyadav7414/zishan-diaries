/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.css",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF7F2',
          200: '#F5EFE6',
          300: '#EFE8DE',
          400: '#E4D9C8',
          500: '#D5C5B0',
        },
        gold: {
          light: '#EAD7A5',
          DEFAULT: '#C5A059',
          dark: '#A68238',
          muted: '#8F7132',
          rich: '#D4AF37',
        },
        charcoal: {
          900: '#151312',
          800: '#1E1B19',
          700: '#2C2725',
          600: '#423B37',
          500: '#5F5650',
          400: '#877B73',
          300: '#B8ADA4',
          200: '#DDD5CC',
          100: '#F0ECE6',
        },
        espresso: '#231B16',
        terracotta: '#A85A43',
        sage: '#60725A',
        inkNavy: '#1E2836',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.2em',
        luxury: '.28em',
        headline: '.04em',
      },
      boxShadow: {
        'luxury': '0 20px 45px -15px rgba(28, 25, 23, 0.08), 0 0 0 1px rgba(197, 160, 89, 0.1)',
        'luxury-hover': '0 30px 60px -20px rgba(28, 25, 23, 0.16), 0 0 0 1px rgba(197, 160, 89, 0.25)',
        'gold-glow': '0 0 25px rgba(197, 160, 89, 0.25)',
      },
      backgroundImage: {
        'paper-texture': "radial-gradient(#C5A059 0.5px, transparent 0.5px)",
      }
    },
  },
  plugins: [],
}
