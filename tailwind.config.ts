import type { Config } from "tailwindcss"

// Flight-logbook palette: warm night ink, paper text, one amber signal.
export default {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Bricolage Grotesque Variable"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
      colors: {
        ink: "#0E0D0B",
        panel: "#171511",
        paper: "#EDE6D6",
        dim: "#9C9483",
        signal: "#F2B33D",
        line: "rgba(237, 230, 214, 0.12)",
      },
      maxWidth: { page: "1320px" },
      keyframes: {
        sweep: { "0%": { transform: "translateX(-100%)" }, "100%": { transform: "translateX(100%)" } },
        blink: { "0%, 100%": { opacity: "1" }, "50%": { opacity: "0.25" } },
      },
      animation: {
        sweep: "sweep 6s cubic-bezier(0.65, 0, 0.35, 1) infinite",
        blink: "blink 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config
