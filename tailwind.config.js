/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#96131c", dark: "#7a0f17" },
      },
      fontFamily: {
        opensans: ['"Open Sans"', "sans-serif"],
      },
      // Every weight class renders as semi bold (600), so the whole page matches the checkout.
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
