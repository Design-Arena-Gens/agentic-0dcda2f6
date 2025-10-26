/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-open-sans)", "sans-serif"],
      },
      colors: {
        indigoAccent: "#6366F1",
        secondaryAccent: "#F59E0B",
        surface: "#0F172A",
        surfaceAlt: "#1E293B",
        cardBorder: "rgba(255,255,255,0.1)",
      },
      boxShadow: {
        glow: "0 20px 45px rgba(99, 102, 241, 0.35)",
      },
      backgroundImage: {
        grid: "linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(15,23,42,0.8) 100%)",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(99, 102, 241, 0.4)" },
          "50%": { boxShadow: "0 0 0 12px rgba(99, 102, 241, 0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        pulseGlow: "pulseGlow 2.8s infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

