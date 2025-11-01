/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    fontFamily: {
      'sans': ['Poppins', 'sans-serif'],
      'heading': ['Montserrat', 'sans-serif'],
    },
    extend: {
      colors: {
        'primary-base': '#4A5A3C',        // --color-primary-base
        'accent-gold': '#C99A45',         // --color-accent-gold
        'accent-terracotta': '#C45E3D',   // --color-accent-terracotta
        'feature-red': '#933636',         // --color-feature-red
        'neutral-soft': '#F5F0E8',        // --color-neutral-soft
        'green-illustration': '#A3E3B6', // A light green color for the illustration background/accents (derived from the image)
      },
      borderRadius: {
        'xl': '1.5rem', // Making corners slightly rounder to match the image
        '2xl': '2rem',
      },
    },
  },
  plugins: [],
}
