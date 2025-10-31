// craco.config.js

module.exports = {
  style: {
    postcss: {
      plugins: [
        // 💡 CRACO overrides the default CRA PostCSS configuration
        // and injects the modern Tailwind plugin correctly.
        require('@tailwindcss/postcss'),
        require('autoprefixer'),
      ],
    },
  },
};