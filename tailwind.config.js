/** Tokens live in src/styles/tokens.css. Tailwind supplies the reset and a few utilities. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        carbon: '#101112',
        graphite: '#1b1d1f',
        paper: '#f2f2ee',
        blue: '#315bff',
        steel: '#969ba1',
        divider: '#303337',
      },
    },
  },
  plugins: [],
}
