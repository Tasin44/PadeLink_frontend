/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0d1b2e',
          800: '#112240',
          700: '#1a2f4a',
          600: '#1e3a5f',
        },
        brand: {
          blue: '#3b82f6',
          blueDark: '#2563eb',
          blueLight: '#60a5fa',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
