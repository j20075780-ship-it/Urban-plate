/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FDF9F2",
          100: "#FAF3E8",
          200: "#F3E7D3",
          300: "#E9D8BB",
        },
        charcoal: {
          700: "#3E3E3C",
          800: "#2B2B29",
          900: "#1E1E1C",
          950: "#141412",
        },
        burnt: {
          400: "#F09A5C",
          500: "#E87B2E",
          600: "#D0641F",
          700: "#A94D16",
        },
      },
      fontFamily: {
        heading: ["Playfair Display", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
