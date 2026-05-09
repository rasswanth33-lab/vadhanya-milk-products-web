/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        milk: '#FDFDFD',
        cream: {
          DEFAULT: '#F9F6F0',
          dark: '#F0EBE1',
        },
        natural: {
          light: '#4F7A5E',
          DEFAULT: '#3B5B46',
          dark: '#283D2F',
        },
        earth: {
          light: '#EBE0D0',
          DEFAULT: '#DDCDB6',
          dark: '#BBAA94',
        },
        wood: {
          DEFAULT: '#8C6E53',
          dark: '#5C4836',
          deep: '#2E241C',
        },
        sun: {
          light: '#FEF3C7',
          DEFAULT: '#FDE68A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-sunlight': 'linear-gradient(to bottom, rgba(253, 253, 253, 0.2), rgba(249, 246, 240, 0.9))',
      },
      animation: {
        'float-slow': 'float-slow 8s ease-in-out infinite',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        }
      }
    },
  },
  plugins: [],
}
