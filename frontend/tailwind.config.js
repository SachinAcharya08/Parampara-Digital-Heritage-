/** @type {import('tailwindcss').Config} */
module.exports = {
  // 💡 IMPORTANT: This tells Tailwind to scan these file paths for utility classes.
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Your custom colors will go here (we added these in the previous turn!)
      colors: {
        'primary-base': '#4A5A3C', 
        'accent-gold': '#C99A45', 
        'accent-terracotta': '#C45E3D', 
        'feature-red': '#933636', 
        'neutral-soft': '#F5F0E8',
      },
    },
  },
  plugins: [],
}