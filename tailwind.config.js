/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': 'var(--color-blue)',
        'brand-yellow': 'var(--color-yellow)',
        'brand-pink': 'var(--color-pink)',
        'brand-dark': 'var(--color-dark)',
      },
      fontFamily: {
        'condensed': ['"Six Caps"', 'sans-serif'],
        'bold': ['"Anton"', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
