/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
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
    },
    extend: {
      colors: {
        primary: "#d41111",
        "accent-cyan": "#00f0ff", // Warna baru
        "background-light": "#f8f6f6",
        "background-dark": "#120a0a", // Lebih gelap
        "surface-dark": "#1f1212",
        "surface-light": "#ffffff",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Noto Sans", "sans-serif"],
      },
      boxShadow: {
        "glow-red": "0 0 15px rgba(212, 17, 17, 0.4)",
        "glow-cyan": "0 0 15px rgba(0, 240, 255, 0.4)",
      },
    },
  },
  plugins: [],
};
