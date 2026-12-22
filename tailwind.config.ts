import type { Config } from "tailwindcss";

// Colors are CSS variables so light and dark share the same class names.
// Change the palette in src/app/globals.css.
const config: Config = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "var(--surface)",
        panel: "var(--panel)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        title: "var(--title)",
        shape: "var(--shape)",
        mark: "var(--mark)",
      },
      fontFamily: { sans: ["var(--font-sora)", "Arial", "sans-serif"] },
      fontSize: {
        hero: ["clamp(2.75rem,5.4vw,4.75rem)", { lineHeight: "1.04", letterSpacing: "-0.055em" }],
        h2: ["clamp(2.1rem,3.6vw,3.1rem)", { lineHeight: "1.12", letterSpacing: "-0.045em" }],
      },
      maxWidth: { content: "1160px" },
    },
  },
  plugins: [],
};

export default config;
