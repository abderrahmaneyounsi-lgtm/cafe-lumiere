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
        cream: "#FDF6EC",
        brown: {
          DEFAULT: "#8B4513",
          dark: "#2C1810",
          medium: "#6B4C3B",
        },
        gold: "#D4A853",
        card: "#FFF9F0",
        border: "#E8D5B7",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        lato: ["var(--font-lato)", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px rgba(44, 24, 16, 0.08)",
        navbar: "0 4px 30px rgba(44, 24, 16, 0.12)",
        lift: "0 20px 50px rgba(44, 24, 16, 0.15)",
        glow: "0 0 40px rgba(212, 168, 83, 0.25)",
        image: "0 12px 40px rgba(44, 24, 16, 0.2)",
      },
      backgroundImage: {
        "coffee-pattern":
          "radial-gradient(circle at 20% 30%, rgba(139, 69, 19, 0.04) 2px, transparent 2px), radial-gradient(circle at 60% 70%, rgba(139, 69, 19, 0.04) 2px, transparent 2px)",
        "gold-shimmer":
          "linear-gradient(135deg, rgba(212,168,83,0.15) 0%, transparent 50%, rgba(212,168,83,0.1) 100%)",
      },
      animation: {
        "fade-in": "fadeIn 1s ease-out forwards",
        "fade-in-up": "fadeInUp 0.8s ease-out forwards",
        "scale-in": "scaleIn 0.6s ease-out forwards",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
