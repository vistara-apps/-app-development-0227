/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(150, 70%, 40%)',
        accent: 'hsl(190, 70%, 50%)',
        background: 'hsl(0, 0%, 95%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(0, 0%, 20%)',
        'text-secondary': 'hsl(0, 0%, 50%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.08)',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-eco': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}