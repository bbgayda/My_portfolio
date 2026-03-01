import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Pink design system ──────────────────
        pink: {
          "50":  "#FFF0F7",
          "100": "#FCE7F3",
          "200": "#FBCFE8",
          "300": "#F9A8D4",
          "400": "#F472B6",
          "500": "#EC4899",
          "600": "#DB2777",  // primary vibrant
          "700": "#BE185D",
          "800": "#9D174D",
          "900": "#831843",
          "950": "#500724",
        },
        blush: {
          "50":  "#FFF0F7",
          "100": "#FDF2F8",
          "200": "#FCE7F3",
          "300": "#FBCFE8",
          "400": "#F9A8D4",
          "500": "#F472B6",
        },
        // ── Backward-compat aliases ───────────────
        primary: {
          "50":  "#FFF0F7",
          "100": "#FCE7F3",
          "200": "#FBCFE8",
          "300": "#F9A8D4",
          "400": "#F472B6",
          "500": "#DB2777",
          "600": "#BE185D",
          "700": "#9D174D",
          "800": "#831843",
          "900": "#500724",
        },
        accent: {
          "50":  "#FFF0F7",
          "100": "#FDF2F8",
          "200": "#FCE7F3",
          "300": "#FBCFE8",
          "400": "#F9A8D4",
          "500": "#F472B6",
          "600": "#EC4899",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans:  ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft:       "0 4px 30px rgba(0,0,0,0.08)",
        "soft-lg":  "0 10px 50px rgba(0,0,0,0.12)",
        "soft-xl":  "0 20px 60px rgba(0,0,0,0.15)",
        purple:     "0 8px 30px rgba(219,39,119,0.25)",
        "purple-lg":"0 15px 50px rgba(219,39,119,0.35)",
        warm:       "0 8px 30px rgba(219,39,119,0.22)",
        "warm-lg":  "0 15px 50px rgba(219,39,119,0.30)",
      },
      animation: {
        float:          "float 6s ease-in-out infinite",
        "float-delayed":"float 6s ease-in-out 2s infinite",
        "float-slow":   "float 8s ease-in-out 1s infinite",
        "pulse-slow":   "pulse 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-12px)" },
        },
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "3rem",
      },
    },
  },
  plugins: [],
};

export default config;
