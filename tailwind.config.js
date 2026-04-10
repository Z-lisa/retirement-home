/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        elder: {
          bg: '#faf7f2',
          text: '#2d2a26',
          accent: '#e67e22',
        }
      },
      fontSize: {
        'elder-base': '18px',
        'elder-lg': '20px',
        'elder-xl': '24px',
        'elder-2xl': '28px',
      }
    },
  },
  plugins: [],
}
