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
        gold: {
          50: '#FDFBF7',
          100: '#F9F3E6',
          200: '#F2E2C2',
          300: '#E8CE99',
          400: '#DEC073',
          500: '#D4AF37', // Primary Luxury Gold
          600: '#B89329',
          700: '#94721D',
          800: '#735615',
          900: '#523C0F',
          light: '#E8C766',
          muted: '#A88932',
          dark: '#8A6D1C',
        },
        obsidian: {
          950: '#050505',
          900: '#080808',
          800: '#121212',
          700: '#1A1A1A',
          600: '#262626',
          500: '#333333',
        },
        ivory: {
          50: '#FAF8F5',
          100: '#F8F3E8',
          200: '#EFE7D5',
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Playfair Display', 'Cinzel', 'serif'],
        heading: ['Cinzel', 'Cormorant Garamond', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #E8C766 0%, #D4AF37 50%, #A88932 100%)',
        'gold-radial': 'radial-gradient(circle, rgba(212,175,55,0.15) 0%, rgba(8,8,8,0) 70%)',
        'obsidian-glass': 'linear-gradient(180deg, rgba(18, 18, 18, 0.85) 0%, rgba(8, 8, 8, 0.95) 100%)',
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.25)',
        'gold-glow-lg': '0 0 45px rgba(212, 175, 55, 0.4)',
        'luxury': '0 20px 50px rgba(0, 0, 0, 0.6)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
