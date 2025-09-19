/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(230, 20%, 15%)',
        surface: 'hsl(230, 20%, 20%)',
        primary: 'hsl(240, 80%, 50%)',
        accent: 'hsl(180, 70%, 60%)',
        'text-primary': 'hsl(0, 0%, 90%)',
        'text-secondary': 'hsl(0, 0%, 70%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '12px',
        'lg': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.2)',
        'modal': '0 16px 48px hsla(0, 0%, 0%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.4,0,0.2,1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.4,0,0.2,1)',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}