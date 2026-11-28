/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#ff5200', // Swiggy/CraveDash signature orange
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        dark: {
          900: '#0f0f10', // Deepest background
          800: '#18181b', // Main dark surface
          700: '#27272a', // Cards and modals
          600: '#3f3f46', // Borders and dividers
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 25px -5px rgba(255, 82, 0, 0.3)',
        'glow-lg': '0 0 35px -5px rgba(255, 82, 0, 0.45)',
      }
    },
  },
  plugins: [],
}
