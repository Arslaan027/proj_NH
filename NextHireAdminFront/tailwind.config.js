const { heroui } = require("@heroui/react");

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        roboto: ["Roboto", "sans-serif"],
      },
      colors: {
        primary: "#2bb24d", // Fallback to #000 if not set
        secondary: "var(--secondary-color, #fff)", // Fallback to #fff
        tertiary: "var(--tertiary-color, #ccc)", // Fallback to #ccc
        "base-100": "#fff",
        "base-200": "#f9f9f9",
      },
      animation: {
        fadeIn: "fadeIn 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [require("daisyui"), heroui()],
  daisyui: {
    themes: false,
  },
};
