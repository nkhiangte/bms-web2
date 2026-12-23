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
          navy: '#142B49',
          'navy-dark': '#0E2038',
          'navy-light': '#1C3B63',
          ivory: '#F8F6F0',
          gold: '#C5A46D',
          'gold-light': '#D3B683',
          'gold-dark': '#8C6D3B',
          charcoal: '#252A32',
        },
      },
      fontFamily: {
        'serif-editorial': ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
