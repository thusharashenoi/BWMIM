import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#041525",
          900: "#0A2342",
          800: "#0E3A66",
          700: "#14508C",
          600: "#1B6BB5",
          500: "#2B7FC4",
          400: "#5A9AD3",
          300: "#8BB8E2",
          200: "#C0D7EE",
          100: "#E8F1FA",
          50: "#F3F8FC",
        },
        saffron: {
          DEFAULT: "#FF671F",
          50: "#FFF3EC",
        },
        india: {
          green: "#046A38",
          gold: "#C9A227",
        },
        paper: "#F5F1E8",
        ink: "#152033",
      },
      fontFamily: {
        sans: [
          "var(--font-noto)",
          "var(--font-deva)",
          "var(--font-beng)",
          "var(--font-taml)",
          "var(--font-telu)",
          "var(--font-gujr)",
          "var(--font-knda)",
          "var(--font-mlym)",
          "var(--font-guru)",
          "Noto Sans",
          "system-ui",
          "sans-serif",
        ],
        display: ["var(--font-source)", "Source Serif 4", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(10, 35, 66, 0.06), 0 8px 24px rgba(10, 35, 66, 0.06)",
        lift: "0 8px 28px rgba(10, 35, 66, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
