/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        parchment: {
          50: "#FFFBF0",
          100: "#FFF5E1",
          200: "#FBE9C7",
          300: "#F2D6A0",
          400: "#E5BE74",
          500: "#D4A24A",
          600: "#B9863A",
          700: "#8B6914",
          800: "#6B4F10",
          900: "#4A370B",
        },
        forest: {
          50: "#F1F8F2",
          100: "#DDEEDD",
          200: "#B7DAB9",
          300: "#88BE8C",
          400: "#5FA264",
          500: "#4A7C59",
          600: "#396348",
          700: "#2F503C",
          800: "#284133",
          900: "#22362C",
        },
        warm: {
          100: "#FFF0DC",
          200: "#FFE0B8",
          300: "#FFC984",
          400: "#FFA94D",
          500: "#E8A838",
          600: "#CC8822",
          700: "#A86B16",
        },
        ink: {
          900: "#2B1A0A",
          800: "#3D2917",
          700: "#523A22",
        },
      },
      fontFamily: {
        title: ['"Ma Shan Zheng"', "serif"],
        story: ['"ZCOOL KuaiLe"', '"Noto Serif SC"', "serif"],
        serif: ['"Noto Serif SC"', "serif"],
      },
      boxShadow: {
        book: "0 25px 50px -12px rgba(43, 26, 10, 0.5), 0 10px 30px -5px rgba(43, 26, 10, 0.3)",
        page: "inset 0 0 40px rgba(139, 105, 20, 0.08), 0 2px 8px rgba(0,0,0,0.08)",
        glow: "0 0 30px rgba(232, 168, 56, 0.4)",
      },
      keyframes: {
        floatUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        sparkle: {
          "0%, 100%": { opacity: "0.3", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.2)" },
        },
      },
      animation: {
        floatUp: "floatUp 0.6s ease-out forwards",
        sparkle: "sparkle 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
