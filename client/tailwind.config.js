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
        dark: {
          950: '#070a13',
          900: '#0B0F19', // Deep dark blue background
          800: '#151c2c', // Lighter dark for cards
          700: '#1e293b', // Borders and hover states
          600: '#334155',
          500: '#475569',
          400: '#64748b',
          300: '#94a3b8',
        },
        primary: {
          400: '#818cf8',
          500: '#6366f1', // Indigo
          600: '#4f46e5',
        },
        accent: {
          400: '#e879f9',
          500: '#d946ef', // Fuchsia
          600: '#c026d3',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      animation: {
        'gradient-x': 'gradient-x 15s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center',
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}