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
        sage: {
          50:  "#f4faf4",
          100: "#e6f5e6",
          200: "#c8e8c7",
          300: "#a4d5a2",
          400: "#83bd81",
          500: "#6aab68",
          600: "#529050",
          700: "#3f7040",
          800: "#335633",
          900: "#294529",
        },
        slate: {
          750: "#404e5e",
          800: "#364555",
          900: "#2a3847",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      backgroundImage: {
        "pleat-pattern":
          "repeating-linear-gradient(135deg, transparent, transparent 8px, rgba(131,189,129,0.06) 8px, rgba(131,189,129,0.06) 9px)",
        "hero-gradient":
          "linear-gradient(135deg, #f8fdf8 0%, #eef7ee 40%, #f0f4f8 100%)",
      },
      animation: {
        "fold-in": "foldIn 0.7s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        foldIn: {
          "0%": { opacity: "0", transform: "scaleY(0.4) translateY(-20px)" },
          "100%": { opacity: "1", transform: "scaleY(1) translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
