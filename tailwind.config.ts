import typography from "@tailwindcss/typography";
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#06FE24",
          "green-soft": "#B9FFC4",
          black: "#030303",
          lavender: "#D4D6F5",
          "lavender-soft": "#E7E8FA",
          white: "#F8F9FF",
          gray: "#6B6C80",
          "deep-green": "#0A8F1C",
        },
        accent: {
          violet: "#7C3AED",
          cyan: "#00D4FF",
          orange: "#FF9F1C",
          pink: "#FF3D9A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem, 4.5vw, 4.4rem)", { lineHeight: "1", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.2rem, 4.1vw, 3.85rem)", { lineHeight: "1.04", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(1.95rem, 3.2vw, 3rem)", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.6rem, 2.2vw, 2.15rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
      },
      maxWidth: {
        shell: "1240px",
        prose: "68ch",
      },
      borderRadius: {
        card: "28px",
        pill: "999px",
      },
      boxShadow: {
        soft: "0 18px 50px -24px rgba(3, 3, 3, 0.22)",
        lift: "0 32px 70px -32px rgba(3, 3, 3, 0.3)",
        glow: "0 0 0 1px rgba(6, 254, 36, 0.25), 0 24px 60px -28px rgba(6, 254, 36, 0.45)",
      },
      backgroundImage: {
        "brand-radial": "radial-gradient(120% 120% at 12% 8%, #FFFFFF 0%, #F8F9FF 42%, #E7E8FA 100%)",
        "brand-mesh":
          "radial-gradient(60% 60% at 80% 0%, rgba(212, 214, 245, 0.9) 0%, rgba(248, 249, 255, 0) 60%), radial-gradient(50% 50% at 0% 100%, rgba(6, 254, 36, 0.16) 0%, rgba(248, 249, 255, 0) 65%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translate3d(0, 18px, 0)" },
          "100%": { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -12px, 0)" },
        },
        marquee: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-50%, 0, 0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 50%" },
          "100%": { backgroundPosition: "-200% 50%" },
        },
        "aurora-shift": {
          "0%, 100%": { transform: "translate3d(-4%, -2%, 0) scale(1)" },
          "50%": { transform: "translate3d(4%, 3%, 0) scale(1.08)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 7s ease-in-out infinite",
        marquee: "marquee 38s linear infinite",
        shimmer: "shimmer 6s linear infinite",
        "aurora-shift": "aurora-shift 18s ease-in-out infinite",
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [typography],
};

export default config;
