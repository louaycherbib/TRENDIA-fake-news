/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'trend-dark': '#0f172a',
        'trend-card': '#1e293b',
        'trend-accent': '#38bdf8',
        'trend-danger': '#ef4444',
        'trend-success': '#22c55e',
        'trend-warning': '#eab308',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
