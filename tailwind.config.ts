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
          black: "#111111",
          white: "#FFFFFF",
          secondary: "#71717a",
          border: "rgba(255, 255, 255, 0.08)",
          "cold-blue": "#007AFF",
          surface: "#1a1a1a",
          "surface-light": "#1a1a1a",
          body: "#a1a1aa",
        },
        industrial: {
          "lab-white": "#111111",
          carbon: "#111111",
          "carbon-light": "#1a1a1a",
          "safety-orange": "#007AFF",
          "laser-blue": "#007AFF",
          border: "rgba(255, 255, 255, 0.08)",
          "border-dark": "rgba(255, 255, 255, 0.06)",
          muted: "#71717a",
          "muted-dark": "#52525b",
        },
        brand: {
          deep: "#007AFF",
          silver: "#71717a",
          amber: "#007AFF",
          blue: "#007AFF",
          black: "#111111",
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
        DEFAULT: "8px",
        none: "0",
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "20px",
        "3xl": "24px",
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
        DEFAULT: "0 1px 3px rgba(0,0,0,0.3)",
        sm: "0 1px 2px rgba(0,0,0,0.2)",
        md: "0 4px 12px rgba(0,0,0,0.3)",
        lg: "0 8px 24px rgba(0,0,0,0.4)",
        xl: "0 16px 48px rgba(0,0,0,0.5)",
        "2xl": "0 24px 64px rgba(0,0,0,0.6)",
        inner: "inset 0 2px 4px 0 rgba(0,0,0,0.3)",
        brand: "0 4px 20px rgba(0,122,255,0.15)",
        industrial: "0 2px 8px rgba(0,0,0,0.3)",
        "industrial-hover": "0 4px 20px rgba(0,0,0,0.4)",
      },
      spacing: {
        18: "4.5rem",
        88: "22rem",
        128: "32rem",
        grid: "20px",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-down": "slideDown 0.5s ease-out",
        "draw-line": "drawLine 2s ease-in-out infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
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
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "65ch",
            color: "#a1a1aa",
            a: {
              color: "#007AFF",
              "&:hover": {
                color: "#0066DD",
              },
            },
            h1: {
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
            },
            h2: {
              color: "#FFFFFF",
              letterSpacing: "-0.01em",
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
