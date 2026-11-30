/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./bin/*.html",
    "./bin/*.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "Helvetica Neue",
          "Arial",
          "sans-serif"
        ]
      },
      letterSpacing: {
        tightest: "-0.03em",
        tighter2: "-0.01em"
      }
    }
  },
  plugins: []
};
