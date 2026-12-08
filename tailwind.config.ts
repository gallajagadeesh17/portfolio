import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0B0D",
        surface: {
          DEFAULT: "#121418",
          hover: "#181B20",
          active: "#1E2229",
          border: "rgba(255, 255, 255, 0.08)",
        },
        primary: {
          DEFAULT: "#F4F2EC",
          muted: "#9CA3AF",
        },
        paper: {
          DEFAULT: "#F8F7F4",
          card: "#FFFFFF",
          border: "rgba(10, 11, 13, 0.10)",
          ink: "#0F1115",
          muted: "#52525B",
        },
        accent: {
          DEFAULT: "#F59E0B",
          light: "#D97706",
          muted: "rgba(245, 158, 11, 0.12)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
        signature: ["var(--font-signature)", "cursive"],
      },
      animation: {
        "marquee-left": "marqueeLeft 28s linear infinite",
        "marquee-right": "marqueeRight 28s linear infinite",
      },
      keyframes: {
        marqueeLeft: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeRight: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "scale(0.98)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
