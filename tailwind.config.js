/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}","./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui'], display: ['var(--font-fraunces)', 'serif'] },
      colors: {
        akados: {
          primary: "#7A0A0A",
          primaryDark: "#5a0707",
          light: "#F7F3F2"
        }
      }
    },
  },
  plugins: [],
};