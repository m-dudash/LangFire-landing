/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#121212",
        ember: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
        },
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        glow: "0 10px 35px rgba(249, 115, 22, 0.35)",
        glass: "0 8px 30px rgba(15, 23, 42, 0.08)",
      },
      keyframes: {
        glowPulse: {
          "0%, 100%": {
            transform: "scale(1)",
            boxShadow: "0 10px 35px rgba(249, 115, 22, 0.22)",
          },
          "50%": {
            transform: "scale(1.03)",
            boxShadow: "0 14px 40px rgba(239, 68, 68, 0.35)",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        glowPulse: "glowPulse 2.2s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at 20% 20%, rgba(251,146,60,0.25), transparent 45%), radial-gradient(circle at 80% 10%, rgba(239,68,68,0.18), transparent 38%), radial-gradient(circle at 60% 85%, rgba(251,146,60,0.2), transparent 35%)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
