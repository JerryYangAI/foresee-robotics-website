import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "2rem",
        lg: "4rem",
        xl: "5rem",
        "2xl": "6rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        space: {
          black: "#05070A",
          white: "#FFFFFF",
          secondary: "#888888",
          border: "rgba(255, 255, 255, 0.125)",
          "cold-blue": "#007AFF",
          surface: "rgba(10, 10, 10, 0.7)",
          "surface-light": "#111111",
          body: "#E0E0E0",
        },
        industrial: {
          "lab-white": "#05070A",
          carbon: "#05070A",
          "carbon-light": "#111111",
          "safety-orange": "#007AFF",
          "laser-blue": "#007AFF",
          border: "rgba(255, 255, 255, 0.125)",
          "border-dark": "rgba(255, 255, 255, 0.08)",
          muted: "#888888",
          "muted-dark": "#666666",
        },
        brand: {
          deep: "#007AFF",
          silver: "#888888",
          amber: "#007AFF",
          blue: "#007AFF",
          black: "#05070A",
          white: "#FFFFFF",
        },
        bg: "var(--bg)",
        fg: "var(--fg)",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
      },
      fontFamily: {
        sans: [
          "Inter",
          "SF Pro Display",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "Roboto Mono",
          "SF Mono",
          "Fira Code",
          "monospace",
        ],
        chinese: [
          "Noto Sans SC",
          "Source Han Sans SC",
          "PingFang SC",
          "Microsoft YaHei",
          "system-ui",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tighter: "-0.05em",
        tight: "-0.025em",
        technical: "0.05em",
        wide: "0.1em",
      },
      borderRadius: {
        DEFAULT: "0",
        none: "0",
        sm: "0",
        md: "0",
        lg: "0",
        xl: "0",
        "2xl": "0",
        "3xl": "0",
        full: "9999px",
      },
      borderWidth: {
        DEFAULT: "1px",
        "0": "0",
        "1": "1px",
        "2": "2px",
        hair: "0.5px",
      },
      boxShadow: {
        none: "none",
        DEFAULT: "none",
        sm: "none",
        md: "none",
        lg: "none",
        xl: "none",
        "2xl": "none",
        inner: "none",
        brand: "none",
        industrial: "none",
        "industrial-hover": "none",
        "glow-blue": "0 0 5px rgba(0, 122, 255, 0.25)",
        "glow-blue-strong": "0 0 15px rgba(0, 122, 255, 0.3)",
      },
      spacing: {
        18: "4.5rem",
        88: "22rem",
        128: "32rem",
        grid: "20px",
        section: "150px",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-down": "slideDown 0.5s ease-out",
        "draw-line": "drawLine 2s ease-in-out infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "crosshair-pulse": "crosshairPulse 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        drawLine: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        crosshairPulse: {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "0.6" },
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "65ch",
            color: "#E0E0E0",
            a: {
              color: "#007AFF",
              "&:hover": {
                color: "#0066DD",
              },
            },
            h1: {
              color: "#FFFFFF",
              letterSpacing: "3px",
            },
            h2: {
              color: "#FFFFFF",
              letterSpacing: "3px",
            },
            h3: {
              color: "#FFFFFF",
            },
            h4: {
              color: "#FFFFFF",
            },
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
