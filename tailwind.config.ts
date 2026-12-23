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
        mark: "var(--mark)",
        photo: "var(--photo)",
      },
      fontFamily: { sans: ["var(--font-sora)", "Arial", "sans-serif"] },
      fontSize: {
        hero: ["clamp(2.75rem,5.4vw,4.75rem)", { lineHeight: "1.04", letterSpacing: "-0.055em" }],
        h2: ["1.85rem", { lineHeight: "1.2", letterSpacing: "-0.04em" }],
      },
      maxWidth: { content: "1160px" },
    },
  },
  plugins: [],
};

export default config;
