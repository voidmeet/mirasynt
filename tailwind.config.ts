import type { Config } from "tailwindcss";

// Mirasynt v3 "Pulse" tokens.
// Night and day: midnight space leads; ice is the daylight surface for corporate detail.
// Mira (red giant) and flare (its glow) are the star — used for the pulse, emphasis and light, never as flat fill everywhere.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: { DEFAULT: "#070B24", deep: "#04071A" },
        space: { DEFAULT: "#121A4A", soft: "#1B2560" },
        mira: { DEFAULT: "#FF4D2E", soft: "#FF7A5C" },
        flare: "#FFB547",
        ice: { DEFAULT: "#E9ECFF", deep: "#D5DBFA" },
        // text on dark
        star: { DEFAULT: "#F4F5FF", muted: "#A9B0D6", faint: "#6B74A8" },
        // text on ice
        night: { DEFAULT: "#070B24", muted: "#4A5280" },
      },
      fontFamily: {
        display: ["var(--font-michroma)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-schibsted)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Michroma is very wide: display sizes are smaller than a condensed face would need.
        "d-1": ["clamp(2.4rem, 6.2vw, 6.4rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "d-2": ["clamp(1.9rem, 4.2vw, 4.2rem)", { lineHeight: "1.06", letterSpacing: "-0.015em" }],
        "d-3": ["clamp(1.45rem, 2.6vw, 2.6rem)", { lineHeight: "1.12", letterSpacing: "-0.01em" }],
        "d-4": ["clamp(1.15rem, 1.6vw, 1.5rem)", { lineHeight: "1.25" }],
        lead: ["clamp(1.1rem, 1.5vw, 1.35rem)", { lineHeight: "1.55" }],
      },
      maxWidth: { shell: "86rem" },
      backgroundImage: {
        "star-glow":
          "radial-gradient(circle at center, rgba(255,181,71,0.9) 0%, rgba(255,77,46,0.85) 18%, rgba(255,77,46,0.25) 40%, rgba(7,11,36,0) 68%)",
      },
      keyframes: {
        pulse: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.18)" },
        },
        ring: {
          "0%": { transform: "scale(0.85)", opacity: "0.9" },
          "80%, 100%": { transform: "scale(1.6)", opacity: "0" },
        },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
      },
      animation: {
        pulse: "pulse 2.4s ease-in-out infinite",
        ring: "ring 2.4s cubic-bezier(0.2,0.6,0.3,1) infinite",
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
