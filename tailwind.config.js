
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#2f6b2f", light: "#5d8a5d", dark: "#245424" },
        accent: { DEFAULT: "#7a4a18", dark: "#5a3713" }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Poppins", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: []
};
