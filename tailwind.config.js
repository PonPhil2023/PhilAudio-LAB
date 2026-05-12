/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        carbon: "#090a0d",
        graphite: "#111318",
        steel: "#8f99a8",
        platinum: "#e5e8ee",
        signal: "#d59642",
        ember: "#f06b32"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(213, 150, 66, 0.18)"
      }
    }
  },
  plugins: []
};

