import type { Config } from "tailwindcss";

/**
 * TOKEN MAP  —  the `@theme inline` layer for Tailwind v3.
 *
 * Every colour utility resolves to a CSS custom property declared in
 * `app/globals.css`, so switching `data-theme` on <html> re-skins the whole
 * site with no JS re-render and no per-component overrides.
 *
 * `color-mix` keeps Tailwind's opacity modifiers working against oklch tokens
 * (`bg-card/60`, `border-primary/25`, …) - the same mechanism Tailwind v4 uses.
 */
const token = (name: string) =>
  `color-mix(in oklab, var(--${name}) calc(<alpha-value> * 100%), transparent)`;

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── tweakcn semantic tokens ── */
        background: token("background"),
        foreground: token("foreground"),
        card: {
          DEFAULT: token("card"),
          foreground: token("card-foreground"),
        },
        popover: {
          DEFAULT: token("popover"),
          foreground: token("popover-foreground"),
        },
        primary: {
          DEFAULT: token("primary"),
          foreground: token("primary-foreground"),
        },
        secondary: {
          DEFAULT: token("secondary"),
          foreground: token("secondary-foreground"),
        },
        muted: {
          DEFAULT: token("muted"),
          foreground: token("muted-foreground"),
        },
        accent: {
          DEFAULT: token("accent"),
          foreground: token("accent-foreground"),
        },
        destructive: {
          DEFAULT: token("destructive"),
          foreground: token("destructive-foreground"),
        },
        border: token("border"),
        input: token("input"),
        ring: token("ring"),
        chart: {
          1: token("chart-1"),
          2: token("chart-2"),
          3: token("chart-3"),
          4: token("chart-4"),
          5: token("chart-5"),
        },
        sidebar: {
          DEFAULT: token("sidebar"),
          foreground: token("sidebar-foreground"),
          primary: token("sidebar-primary"),
          "primary-foreground": token("sidebar-primary-foreground"),
          accent: token("sidebar-accent"),
          "accent-foreground": token("sidebar-accent-foreground"),
          border: token("sidebar-border"),
          ring: token("sidebar-ring"),
        },

        /* ── Farmex effect tokens ── */
        "surface-raised": token("surface-raised"),
      },
      borderRadius: {
        sm: "calc(var(--radius) - 0.375rem)",
        md: "calc(var(--radius) - 0.125rem)",
        lg: "var(--radius)",
        xl: "calc(var(--radius) + 0.25rem)",
        "2xl": "calc(var(--radius) + 0.5rem)",
        "3xl": "calc(var(--radius) + 1rem)",
      },
      boxShadow: {
        "2xs": "var(--shadow-2xs)",
        xs: "var(--shadow-xs)",
        sm: "var(--shadow-sm)",
        DEFAULT: "var(--shadow)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
        "2xl": "var(--shadow-2xl)",
        glow: "var(--glow-soft)",
        "glow-primary": "var(--glow-primary)",
        "glow-strong": "var(--glow-strong)",
        "glow-accent": "var(--glow-accent)",
        "glow-data": "var(--glow-data)",
      },
      fontFamily: {
        sans: "var(--font-sans)",
        display: "var(--font-display)",
        mono: "var(--font-mono)",
        serif: "var(--font-serif)",
        stat: "var(--font-stat)",
      },
      letterSpacing: {
        normal: "var(--tracking-normal)",
      },
      /**
       * Tailwind's default opacity scale skips steps (…/25, /30, /35…), so
       * modifiers like `bg-card/38` silently emit nothing. Full integer scale
       * keeps every alpha the design uses valid.
       */
      opacity: Object.fromEntries(
        Array.from({ length: 101 }, (_, index) => [index, `${index / 100}`]),
      ),
      backgroundImage: {
        "grid-overlay":
          "linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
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
      transitionTimingFunction: {
        premium: "var(--ease-premium)",
      },
    },
  },
  plugins: [],
};

export default config;
