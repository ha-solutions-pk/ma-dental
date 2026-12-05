import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Forest green — the clinic's primary colour (fresh, natural,
        // calm; deliberately NOT the previous clinics' teal, plum or
        // navy). Warm amber-gold accent, ivory base.
        navy: {
          50: "#eef7f0",
          100: "#d9ecdd",
          200: "#b5d9bf",
          300: "#83bf95",
          400: "#4da26a",
          500: "#2f8a52",
          600: "#226e41",
          700: "#1c5836",
          800: "#17462c",
          900: "#123824",
          950: "#0a2415",
        },
        // Warm amber — the accent (buttons, highlights).
        accent: {
          DEFAULT: "#b45309",
          dark: "#92400e",
          light: "#fef3c7",
        },
        ice: "#f7faf7",
        mist: "#e9f2ea",
        gold: "#c9a227",
        ink: "#10231a",
        muted: "#4b5f53",
      },
      fontFamily: {
        display: ['"Fraunces"', '"Inter"', "sans-serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
