/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        fontFamily: {
          sans: ['Noto Sans TC', 'Inter', 'sans-serif'],
          inter: ['Inter', 'sans-serif'],
        },
        colors: {
          brand: {
            navy: '#2D506F',
            purple: '#6C4EE8',
            teal: '#00C9A7',
            orange: '#FF6B35',
            light: '#F8F7F4',
          }
        },
        animation: {
          'float': 'float 3s ease-in-out infinite',
          'spin-slow': 'spin 12s linear infinite',
          'pulse-slow': 'pulse 4s ease-in-out infinite',
        },
        keyframes: {
          float: {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-10px)' },
          }
        }
      },
    },
    plugins: [],
  }
