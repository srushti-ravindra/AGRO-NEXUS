/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#16A34A",
        "primary-light": "#86EFAC",
        dark: "#1E293B",
      },
      backdropBlur: {
        xl: "24px",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
