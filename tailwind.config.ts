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
        primary: {
          DEFAULT: "#2563EB",
          dark: "#1D4ED8",
          light: "#EFF6FF",
        },
        accent: {
          DEFAULT: "#38BDF8",
          light: "#E0F2FE",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          secondary: "#F8FAFC",
        },
        ink: {
          DEFAULT: "#0F172A",
          secondary: "#64748B",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        heading: [
          "Plus Jakarta Sans",
          "Inter",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(15, 23, 42, 0.06), 0 2px 8px -2px rgba(15, 23, 42, 0.04)",
        card: "0 10px 30px -10px rgba(37, 99, 235, 0.12), 0 4px 12px -4px rgba(15, 23, 42, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
