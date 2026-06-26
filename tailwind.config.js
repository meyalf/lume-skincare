/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'cream': '#F9F8F6',
        'slate-blue': '#5C6F8A',
        'slate-dark': '#3A4A5C',
        'ink': '#1C1C1E',
        'mist': '#8E9AAB',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
