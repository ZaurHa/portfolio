/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./components/**/*.{js,ts,jsx,tsx}', './app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Farben und Schriften der Marke, dieselben wie in app/refokus.css und buehnen/stil
      colors: {
        nacht: '#10182f',
        'nacht-2': '#18223f',
        creme: '#fff8ea',
        gelb: '#f7b500',
        schwarz: '#15171a',
        blau: '#1b4da0',
        blaugrau: '#a9bad2',
      },
      fontFamily: {
        sans: ['Sofia Sans', 'Sofia Ersatz', 'system-ui', 'sans-serif'],
        schild: ['Schild', 'Schild Ersatz', 'Impact', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
