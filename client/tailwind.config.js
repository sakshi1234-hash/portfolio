/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          900: '#0B0F19', // Deep Space Black
        },
        cosmic: {
          purple: '#6A5ACD', // Cosmic Purple
        },
        neon: {
          blue: '#00E5FF', // Neon Blue
        },
        galactic: {
          pink: '#FF2D95', // Galactic Pink
        },
        soft: {
          white: '#E6E6E6', // Soft White
        }
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      }
    },
  },
  plugins: [],
}
