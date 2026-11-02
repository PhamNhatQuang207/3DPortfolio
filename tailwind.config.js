/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Lacquer-painting (sơn mài) palette; keep in sync with src/palette.ts
      colors: {
        ink: '#140F0C',
        cinnabar: '#B8231C',
        eggshell: '#F1E8D8',
        gold: '#C9A24A',
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
