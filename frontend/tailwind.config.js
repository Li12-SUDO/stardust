/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,vue}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        ink: "#0a0a0a",
        gold: {
          DEFAULT: "#b8945f",
          soft: "#d4b483",
        },
        paper: "#faf8f5",
        mist: "#f2efe9",
        line: "#e5e0d8",
        muted: "#8a8378",
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
