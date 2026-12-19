/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        opensans: ['"Open Sans"', "sans-serif"],
      },
      fontWeight: {
        normal: "600",
        medium: "600",
        semibold: "600",
        bold: "600",
        extrabold: "600",
      },
    },
  },
  plugins: [],
};