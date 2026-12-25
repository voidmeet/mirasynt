import type { Config } from "tailwindcss";

// Mirasynt "Eight pieces" tokens (Jamun). Surfaces are solid colours; the blocks bring the light and shadow.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        plum: { DEFAULT: "#35093A", deep: "#1F0423", light: "#54195A" },
        indigo: "#1E0A3A",
        forest: "#0E5A45",
        wine: "#8C1F4B",
        pista: { DEFAULT: "#C9E265", edge: "#94AB35" },
        rose: { DEFAULT: "#FF7FB0", edge: "#C64B7D" },
        sky: "#5CC8F2",
        marigold: { DEFAULT: "#FFB21A", edge: "#C17F00" },
        /** Quiet text on plum, and on white. */
        lilac: "#E2CDE6",
        ink: { DEFAULT: "#35093A", soft: "#6A4A6E" },
      },
      fontFamily: { sans: ["var(--font-familjen)", "Arial", "sans-serif"] },
      fontSize: {
        "d-hero": ["clamp(2.75rem, 6.5vw, 6.75rem)", { lineHeight: "0.94", letterSpacing: "-0.035em" }],
        "d-1": ["clamp(3.1rem, 8.4vw, 8rem)", { lineHeight: "0.92", letterSpacing: "-0.035em" }],
        "d-2": ["clamp(2.35rem, 5.2vw, 4.75rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        "d-3": ["clamp(1.65rem, 2.7vw, 2.4rem)", { lineHeight: "1.06", letterSpacing: "-0.02em" }],
        lead: ["clamp(1.15rem, 1.5vw, 1.375rem)", { lineHeight: "1.45" }],
      },
      maxWidth: { shell: "90rem" },
    },
  },
  plugins: [],
};

export default config;
