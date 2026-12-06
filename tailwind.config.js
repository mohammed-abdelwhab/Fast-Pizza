/** @type {import('tailwindcss').Config} */
//eslint-disable-next-line
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Color palette (Material 3 / Stitch)
      colors: {
        background: "#fff8f5",
        "on-background": "#1e1b19",
        "on-primary-fixed": "#370e00",
        "on-primary-fixed-variant": "#7f2b00",
        "on-secondary-fixed": "#2a1700",
        "on-secondary-fixed-variant": "#653e00",
        "on-tertiary-fixed": "#002113",
        "on-tertiary-fixed-variant": "#005236",
        "surface-dim": "#e0d8d5",
        "surface-bright": "#fff8f5",
        "surface-variant": "#e9e1dd",
        "inverse-primary": "#ffb599",
        surface: "#fff8f5",
        "surface-container-low": "#faf2ee",
        "surface-container": "#f4ece8",
        "surface-container-high": "#eee7e3",
        "surface-container-highest": "#e9e1dd",
        "surface-container-lowest": "#ffffff",
        primary: "#a33900",
        "primary-container": "#cc4900",
        "primary-fixed": "#ffdbce",
        "primary-fixed-dim": "#ffb599",
        secondary: "#855300",
        "secondary-container": "#fea619",
        "secondary-fixed": "#ffddb8",
        "secondary-fixed-dim": "#ffb95f",
        tertiary: "#006947",
        "tertiary-container": "#00855b",
        "tertiary-fixed": "#6ffbbe",
        "tertiary-fixed-dim": "#4edea3",
        error: "#ba1a1a",
        "error-container": "#ffdad6",
        outline: "#8e7166",
        "outline-variant": "#e2bfb2",
        "on-surface": "#1e1b19",
        "on-surface-variant": "#5a4138",
        "on-primary": "#ffffff",
        "on-secondary": "#ffffff",
        "on-tertiary": "#ffffff",
        "on-primary-container": "#fffbff",
        "on-secondary-container": "#684000",
        "on-tertiary-container": "#f5fff6",
        "on-error": "#ffffff",
        "on-error-container": "#93000a",
        "inverse-surface": "#33302d",
        "inverse-on-surface": "#f7efeb",
        "surface-tint": "#a73a00",
      },

      // Typography
      fontFamily: {
        "display-hero": ["Plus Jakarta Sans", "sans-serif"],
        "headline-lg": ["Plus Jakarta Sans", "sans-serif"],
        "headline-md": ["Plus Jakarta Sans", "sans-serif"],
        "headline-sm": ["Plus Jakarta Sans", "sans-serif"],
        "label-base": ["Inter", "sans-serif"],
        "label-caps": ["Inter", "sans-serif"],
        "body-base": ["Inter", "sans-serif"],
        "body-lg": ["Inter", "sans-serif"],
        "body-sm": ["Inter", "sans-serif"],
        "price-tabular": ["Inter", "sans-serif"],
      },

      // Typography scale
      fontSize: {
        "display-hero": [
          "56px",
          { lineHeight: "60px", letterSpacing: "-0.03em", fontWeight: "800" },
        ],
        "display-hero-mobile": [
          "36px",
          { lineHeight: "40px", letterSpacing: "-0.025em", fontWeight: "800" },
        ],
        "headline-lg": [
          "30px",
          { lineHeight: "36px", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        "headline-lg-mobile": [
          "24px",
          { lineHeight: "30px", letterSpacing: "-0.015em", fontWeight: "700" },
        ],
        "headline-md": [
          "20px",
          { lineHeight: "28px", letterSpacing: "-0.015em", fontWeight: "700" },
        ],
        "headline-sm": [
          "18px",
          { lineHeight: "24px", letterSpacing: "-0.01em", fontWeight: "700" },
        ],
        "body-lg": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "body-base": ["15px", { lineHeight: "22px", fontWeight: "400" }],
        "body-sm": ["13px", { lineHeight: "18px", fontWeight: "400" }],
        "label-base": ["14px", { lineHeight: "20px", fontWeight: "600" }],
        "label-caps": [
          "11px",
          { lineHeight: "16px", letterSpacing: "0.06em", fontWeight: "700" },
        ],
        "price-tabular": [
          "16px",
          { lineHeight: "22px", letterSpacing: "-0.01em", fontWeight: "700" },
        ],
      },

      // Spacing system
      spacing: {
        "space-xs": "0.25rem",
        "space-sm": "0.5rem",
        "space-md": "1rem",
        "space-lg": "1.5rem",
        "space-xl": "2rem",
        "gutter-mobile": "0.75rem",
        "gutter-tablet": "1rem",
        gutter: "1.25rem",
        margin: "1.5rem",
        "margin-mobile": "1rem",
      },

      // Border radius
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },

      // Shadows
      boxShadow: {
        sm: "0 1px 2px rgba(0,0,0,0.05)",
        md: "0 4px 12px rgba(0,0,0,0.08)",
        lg: "0 8px 24px rgba(0,0,0,0.12)",
        xl: "0 16px 48px rgba(0,0,0,0.16)",
        header: "0 1px 8px rgba(0,0,0,0.04)",
      },

      // Keep your existing animations for now (we'll migrate gradually)
      animation: {
        "float-pizza": "float 4s ease-in-out infinite",
        bump: "bump 0.35s ease-out",
        "slide-up": "slide-up 0.3s ease-out",
        "slide-down": "slide-down 0.25s ease-in forwards",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(2deg)" },
        },
        bump: {
          "0%, 100%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.4)" },
        },
        "slide-up": {
          from: { transform: "translateY(100%)" },
          to: { transform: "translateY(0)" },
        },
        "slide-down": {
          from: { transform: "translateY(0)" },
          to: { transform: "translateY(100%)" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: ".5" },
        },
      },
    },
  },
  plugins: [],
};
