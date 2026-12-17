/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF6F0",
        blush: "#F6E4E6",
        cocoa: "#3B231A",
        goldchampagne: "#C8A252",
        mutedrose: "#C87D87",
        rosedark: "#A9626C",
        warmcard: "#FFFDF9",
        cakeborder: "#EADAD4",
      },
      fontFamily: {
        heading: ["'Cormorant Garamond'", "'Playfair Display'", "Georgia", "serif"],
        body: ["'Inter'", "'Manrope'", "sans-serif"],
      },
    },
  },
  plugins: [],
};