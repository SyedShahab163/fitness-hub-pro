import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        royal: { DEFAULT: "#2563EB", dark: "#1D4ED8", light: "#3B82F6" },
        emerald: { DEFAULT: "#10B981", dark: "#059669", light: "#34D399" },
        accent: { DEFAULT: "#F97316", dark: "#EA580C", light: "#FB923C" },
        surface: "#FFFFFF",
        section: "#F8FAFC",
        ink: "#0F172A",
        muted: "#64748B",
        border: "#E2E8F0",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #2563EB 0%, #10B981 100%)",
        "accent-gradient": "linear-gradient(135deg, #F97316 0%, #FB923C 100%)",
        "hero-glow": "radial-gradient(circle at 30% 20%, rgba(37,99,235,0.12) 0%, rgba(255,255,255,0) 60%)",
      },
      boxShadow: {
        soft: "0 4px 20px rgba(15, 23, 42, 0.06)",
        card: "0 10px 40px rgba(15, 23, 42, 0.08)",
        "card-hover": "0 20px 50px rgba(37, 99, 235, 0.15)",
        glow: "0 0 40px rgba(37, 99, 235, 0.25)",
        premium: "0 2px 8px rgba(15,23,42,0.04), 0 12px 32px rgba(15,23,42,0.08), 0 32px 64px -16px rgba(37,99,235,0.12)",
        "premium-hover": "0 4px 12px rgba(15,23,42,0.06), 0 20px 40px rgba(15,23,42,0.10), 0 40px 80px -16px rgba(37,99,235,0.22)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-16px) rotate(3deg)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
