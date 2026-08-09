import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        "paper-warm": "var(--paper-warm)",
        bone: "var(--bone)",
        "bone-soft": "var(--bone-soft)",
        ink: {
          DEFAULT: "var(--ink)",
          soft: "var(--ink-soft)",
          mute: "var(--ink-mute)",
          faint: "var(--ink-faint)",
        },
        brand: {
          DEFAULT: "var(--brand)",
          dark: "var(--brand-dark)",
          soft: "var(--brand-soft)",
          tint: "var(--brand-tint)",
        },
        line: {
          DEFAULT: "var(--line)",
          hover: "var(--line-hover)",
          soft: "var(--line-soft)",
          faint: "var(--line-faint)",
        },
        deep: {
          bg: "var(--deep-bg)",
          ink: "var(--deep-ink)",
          line: "var(--deep-line)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      spacing: {
        "4.5": "18px",
        "13": "52px",
        "15": "58px",
        "17": "68px",
      },
      maxWidth: {
        ig: "1360px",
        "ig-wide": "1480px",
      },
      borderRadius: {
        xl2: "18px",
        "3xl": "28px",
      },
      boxShadow: {
        ig: "0 30px 60px -30px var(--shadow-color)",
        card: "0 18px 40px -28px var(--shadow-color), inset 0 0 0 1px var(--line-soft)",
        pop: "0 14px 26px -16px rgba(237,21,21,0.45)",
      },
      transitionTimingFunction: {
        ig: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulse2: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        marquee: "marquee 42s linear infinite",
        "marquee-slow": "marquee 64s linear infinite",
        pulse2: "pulse2 2.4s ease-in-out infinite",
        "spin-slow": "spin-slow 38s linear infinite",
      },
      letterSpacing: {
        widest2: "0.22em",
        widest3: "0.32em",
      },
    },
  },
  plugins: [],
};

export default config;
