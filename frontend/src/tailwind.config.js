/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        exam: {
          bg: '#071A2E',      // Deep dark blue background
          sidebar: '#0B2545', // Slightly lighter blue for sidebar
          card: '#102A43',    // Foreground blue for question cards
          primary: '#2563EB', // Bright blue for buttons
          secondary: '#334155', 
          success: '#22C55E',
          danger: '#EF4444',
          warning: '#F59E0B',
          text: '#FFFFFF',
          muted: '#CBD5E1',
          border: '#1E3A5F'   // Dark blue border
        }
      }
    },
  },
  plugins: [],
}