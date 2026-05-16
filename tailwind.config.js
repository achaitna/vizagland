/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1a3c5e', dark: '#0f2540', light: '#2a5a8a' },
        accent: { DEFAULT: '#e07b39', hover: '#c96a28', light: '#fef6f0' },
        teal: { DEFAULT: '#1a8a72', light: '#f0fdf9' },
        navy: { DEFAULT: '#0a1929' },
      },
      fontFamily: {
        sans: ['Noto Sans', 'Segoe UI', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
