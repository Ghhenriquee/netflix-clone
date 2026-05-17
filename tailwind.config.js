/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        netflix: ["'Netflix Sans'", "'Helvetica Neue'", "Helvetica", "Arial", "sans-serif"],
      },
      colors: {
        netflix: {
          red: "#E50914",
          dark: "#141414",
          card: "#181818",
        },
      },
    },
  },
  plugins: [],
};