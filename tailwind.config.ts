import type { Config } from "tailwindcss"

// Monochrome with one warm brown. Black, bone white, greys — brown only for the moment that matters.
export default {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Tight Variable"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
      colors: {
        ink: "#0A0A0A",
        panel: "#141312",
        paper: "#F2EEE8",
        dim: "#8C8782",
        signal: "#A47148",
        line: "rgba(242, 238, 232, 0.1)",
      },
      keyframes: {
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        blink: { "0%, 100%": { opacity: "1" }, "50%": { opacity: "0.25" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
      },
      animation: {
        shimmer: "shimmer 1.6s linear infinite",
        blink: "blink 1.6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config
