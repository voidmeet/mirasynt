import type { Config } from "tailwindcss";

// Mirasynt design tokens.
// Palette: deep near-black base, two glass surface tones, a blue/violet
// "convergence" accent pair (the two lines that meet to form the wordmark
// in the reveal sequence), and a warm signal amber reserved ONLY for the
// hiring section so it reads as a distinct, purposeful call-to-action zone.
const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#05060A", // primary background
          raised: "#0A0C16", // section panels
          overlay: "#10131F", // cards / glass base
        },
        ink: {
          DEFAULT: "#F3F5FA", // primary text
          muted: "#8992AC", // secondary text
          faint: "#4B5169", // tertiary / disabled
        },
        line: "rgba(255,255,255,0.08)",
        "line-strong": "rgba(255,255,255,0.16)",
        accent: {
          blue: "#4C7CFF",
          violet: "#9B6BFF",
          cyan: "#5FE3D3",
        },
        signal: {
          amber: "#FFB25B",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "grad-converge":
          "linear-gradient(90deg, #4C7CFF 0%, #9B6BFF 100%)",
        "grad-radial-blue":
          "radial-gradient(circle at center, rgba(76,124,255,0.35), transparent 70%)",
        "grad-radial-violet":
          "radial-gradient(circle at center, rgba(155,107,255,0.30), transparent 70%)",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(2%, -3%, 0)" },
        },
        "float-slower": {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(-3%, 2%, 0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "border-spin": {
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 3.5s ease-in-out infinite",
        "float-slow": "float-slow 14s ease-in-out infinite",
        "float-slower": "float-slower 18s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
        "border-spin": "border-spin 6s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
