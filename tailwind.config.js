/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./contexts/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          light: "#FAF8F3",
          card: "#FFFFFF",
          border: "#E8E3D9",
          dark: "#211F1C",
          darkcard: "#2A2723",
          darkborder: "#3A3631",
        },
        ink: {
          DEFAULT: "#2B2823",
          soft: "#6B665D",
          dark: "#F1EDE4",
          darksoft: "#A8A196",
        },
        clay: {
          50: "#FBF0E9",
          100: "#F3D9C8",
          300: "#E0A47B",
          500: "#C1633A",
          600: "#A94F2B",
          700: "#8A3F22",
        },
        sage: {
          100: "#E4EBE1",
          300: "#B7C9AE",
          500: "#6E8B5F",
          600: "#556C49",
        },
      },
      fontFamily: {
        display: ["'Source Serif 4'", "Georgia", "serif"],
        body: [
          "'Inter'",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(43, 40, 35, 0.06), 0 4px 16px rgba(43, 40, 35, 0.04)",
        softDark: "0 1px 2px rgba(0,0,0,0.3), 0 4px 20px rgba(0,0,0,0.25)",
      },
      borderRadius: {
        xl2: "1.1rem",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseRing: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.35s ease-out",
        pulseRing: "pulseRing 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
