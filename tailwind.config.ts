import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        petrol: {
          50: "#f2f7fa",
          100: "#e1edf3",
          200: "#bdcdd9",
          300: "#84aec9",
          400: "#4f8bb0",
          500: "#255f80",
          600: "#1a5272",
          700: "#125f86",
          800: "#21465c",
          900: "#163344",
        },
      },
      fontFamily: {
        sans: ["var(--font-ibm-arabic)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
