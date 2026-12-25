import type { Config } from "tailwindcss";

// Mirasynt "Eight pieces" tokens (Jamun). Deep solid colours; the light and shadow come from the studio renders.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        plum: { DEFAULT: "#35093A", deep: "#1F0423", light: "#54195A" },
        indigo: "#1E0A3A",
        forest: "#0E5A45",
        wine: "#8C1F4B",
        pista: "#C9E265",
        rose: "#FF7FB0",
        sky: "#5CC8F2",
        marigold: "#FFB21A",
        /** Quiet text on plum, and on white. */
        lilac: "#E2CDE6",
        ink: { DEFAULT: "#35093A", soft: "#6A4A6E" },
      },
      fontFamily: { sans: ["var(--font-familjen)", "Arial", "sans-serif"] },
      fontSize: {
        "d-1": ["clamp(2.6rem, 5.4vw, 5.6rem)", { lineHeight: "0.98", letterSpacing: "-0.032em" }],
        "d-2": ["clamp(2.15rem, 4vw, 3.9rem)", { lineHeight: "1.02", letterSpacing: "-0.028em" }],
        "d-3": ["clamp(1.5rem, 2.1vw, 2rem)", { lineHeight: "1.06", letterSpacing: "-0.02em" }],
        lead: ["clamp(1.15rem, 1.5vw, 1.375rem)", { lineHeight: "1.45" }],
      },
      maxWidth: { shell: "90rem" },
    },
  },
  plugins: [],
};

export default config;
