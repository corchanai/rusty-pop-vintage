/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'rusty-red': '#E63946',
        'rusty-yellow': '#F1FA8C',
        'rusty-navy': '#1D3557',
        'rusty-cream': '#F1FAEE',
        'rusty-black': '#111111',
      }
    },
  },
  plugins: [],
}