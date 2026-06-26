/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./data/**/*.{js,jsx,ts,tsx}",
    "./hooks/**/*.{js,jsx,ts,tsx}",
    "./lib/**/*.{js,jsx,ts,tsx}",
    "./services/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f3f7ff",
          100: "#e9f0ff",
          700: "#174faa",
          800: "#123f92",
          900: "#0b2c6f"
        },
        local: {
          green: "#178b52",
          amber: "#b86600",
          red: "#c73b47",
          ink: "#17202d",
          muted: "#6d788b",
          line: "#e4e8ef",
          canvas: "#f5f7fa"
        }
      },
      boxShadow: {
        local: "0 16px 45px rgba(22, 45, 82, 0.09)",
        soft: "0 7px 24px rgba(22, 45, 82, 0.07)"
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
