/** @type {import('tailwindcss').Config} */
const { heroui } = require("@heroui/theme");

module.exports = {
    darkMode: "class",
  content: [
    // Your specific project structure
    "./app/**/*.{js,ts,jsx,tsx}",
    "./layouts/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./shared/**/*.{js,ts,jsx,tsx}",
    
    // All HeroUI components
    "./node_modules/@heroui/theme/dist/components/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        // Custom colors if needed
        primary: '#10b981',
        secondary: '#059669',
      },
           fontFamily: {
        'ivy-journal': ['Ivy Journal', 'serif'],
           'inter-tight': ['"Inter Tight"', 'sans-serif'],
      },
    },
  },

  plugins: [heroui()],
}