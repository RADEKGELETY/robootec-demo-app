/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 32px rgba(34, 211, 238, 0.18)",
        violetGlow: "0 0 36px rgba(139, 92, 246, 0.2)"
      }
    }
  },
  plugins: []
};
