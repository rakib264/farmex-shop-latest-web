import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        soil: "#0D1A0E",
        canopy: "#0A2E14",
        moss: "#1A4D2E",
        leaf: "#2ECC71",
        solar: "#F5C842",
        mist: "#E8F5EC",
        fog: "#A8C5B0",
        data: "#00FFB3",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "grid-overlay": "linear-gradient(rgba(168, 197, 176, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 197, 176, 0.06) 1px, transparent 1px)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
