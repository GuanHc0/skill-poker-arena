import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        void: "#050406",
        obsidian: "#0c0b0f",
        carbon: "#161218",
        gold: "#d6ad55",
        champagne: "#f7e5b5",
        ember: "#8f1d25",
        crimson: "#c83a42",
        neon: "#2de2e6"
      },
      boxShadow: {
        halo: "0 0 60px rgba(214, 173, 85, 0.22)",
        card: "0 20px 80px rgba(0, 0, 0, 0.48)"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
