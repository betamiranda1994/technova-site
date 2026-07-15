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
          dark: '#030712',
          darker: '#090d16',
          card: '#0f172a',
          purple: '#8b5cf6',
          blue: '#3b82f6',
          cyan: '#06b6d4',
          accent: '#c084fc'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-slow': 'glow 8s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { transform: 'scale(1) translate(0px, 0px)', opacity: '0.3' },
          '50%': { transform: 'scale(1.2) translate(10px, -20px)', opacity: '0.6' },
          '100%': { transform: 'scale(0.9) translate(-10px, 10px)', opacity: '0.3' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        }
      }
    },
  },
  plugins: [],
}
