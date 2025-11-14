/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Arimo"', 'sans-serif'],
      },
      colors: {
        'brand-bg': '#0F172B',
        'card-bg': '#1E293B',
        'accent': '#FDC700',
        'accent-dark': '#E0B000',
        'text-primary': '#FFFFFF',
        'text-secondary': '#90A1B9',
        'border-color': '#1D293D80',
        'danger': '#EF4444',
      },
      boxShadow: {
        'lamp-glow': '0 0 40px 10px rgba(253, 199, 0, 0.5)',
      }
    },
  },
  plugins: [],
}
