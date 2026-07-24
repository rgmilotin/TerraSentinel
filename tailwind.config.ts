import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        base: "#0B0F0D",
        surface: "#131A17",
        "surface-elevated": "#1B231F",
        copper: {
          DEFAULT: "#C97C4A",
          light: "#D9986B"
        },
        emerald: {
          DEFAULT: "#3FA66B"
        },
        amber: {
          DEFAULT: "#E8A33D"
        },
        danger: {
          DEFAULT: "#E4572E"
        },
        "text-primary": "#F2EFE9",
        "text-secondary": "#A8ADA6",
        border: "#26302B"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-space-grotesk)", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "grain-gradient":
          "radial-gradient(circle at 20% 20%, rgba(201,124,74,0.08), transparent 45%), radial-gradient(circle at 80% 0%, rgba(63,166,107,0.08), transparent 40%), radial-gradient(circle at 50% 100%, rgba(201,124,74,0.05), transparent 50%)"
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.35)",
        "glow-copper": "0 0 40px rgba(201,124,74,0.25)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        shimmer: "shimmer 2.5s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
