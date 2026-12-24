/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bms: {
          navy: '#2A3445',
          'navy-dark': '#2A3445',
          'navy-light': '#2A3445',
          ivory: '#F8F6F0',
          gold: '#C5A46D',
          'gold-light': '#D3B683',
          'gold-dark': '#8C6D3B',
          charcoal: '#252A32',
        },
      },
      fontFamily: {
        'serif-editorial': ['Tahoma', 'Geneva', 'sans-serif'],
        sans: ['Arial', 'Helvetica', 'sans-serif'],
        mono: ['Tahoma', 'Geneva', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
