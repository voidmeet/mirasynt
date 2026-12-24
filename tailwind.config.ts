import type { Config } from "tailwindcss";

// Mirasynt v2 design tokens.
// Editorial, type-led system: warm paper + deep ink, one electric accent
// (ultramarine — a nod to the v1 brand blue) and a vermilion "signal" used
// sparingly for status and priority. Dark "ink" sections give rhythm.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    container: { center: true },
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F4F2ED",
          raised: "#FBFAF7",
          sunk: "#EAE7E0",
        },
        ink: {
          DEFAULT: "#0C0C0E",
          soft: "#1A1A1F",
          muted: "#5E5C58",
          faint: "#8F8C86",
        },
        line: {
          DEFAULT: "rgba(12,12,14,0.12)",
          strong: "rgba(12,12,14,0.24)",
          dark: "rgba(244,242,237,0.14)",
        },
        accent: {
          DEFAULT: "#2E3BFF",
          soft: "#DADDFF",
          bright: "#7C86FF",
        },
        signal: "#FF5A1F",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(3.25rem, 9vw, 9.5rem)", { lineHeight: "0.92", letterSpacing: "-0.045em" }],
        "display-lg": ["clamp(2.5rem, 6vw, 6rem)", { lineHeight: "0.95", letterSpacing: "-0.04em" }],
        "display-md": ["clamp(2rem, 4.2vw, 4rem)", { lineHeight: "1", letterSpacing: "-0.035em" }],
        "display-sm": ["clamp(1.5rem, 2.6vw, 2.5rem)", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
      },
      maxWidth: {
        shell: "88rem",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        draw: {
          "0%": { strokeDashoffset: "1" },
          "100%": { strokeDashoffset: "0" },
        },
        pulseDot: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(255,90,31,0.55)" },
          "70%": { boxShadow: "0 0 0 8px rgba(255,90,31,0)" },
        },
        travel: {
          "0%": { offsetDistance: "0%", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { offsetDistance: "100%", opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        draw: "draw 1.8s cubic-bezier(0.65,0,0.35,1) forwards",
        "pulse-dot": "pulseDot 2.2s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
