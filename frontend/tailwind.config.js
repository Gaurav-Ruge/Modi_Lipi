/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        modi: {
          50:  '#fdf8f0',
          100: '#faecd8',
          200: '#f4d5ab',
          300: '#ecb76e',
          400: '#e49a3a',
          500: '#d97b1c',
          600: '#c15f14',
          700: '#a04514',
          800: '#823717',
          900: '#6b2f16',
          950: '#3a1609',
        },
        ink: {
          50:  '#f4f6f7',
          100: '#e3e7ea',
          200: '#c9d1d8',
          300: '#a4b0bc',
          400: '#778898',
          500: '#5c6d7d',
          600: '#4f5c6a',
          700: '#444e59',
          800: '#3c444d',
          900: '#353b42',
          950: '#1e2328',
        },
        parchment: {
          50:  '#fefdf8',
          100: '#fdf9e8',
          200: '#faf0c8',
          300: '#f6e3a0',
          400: '#f0ce6b',
          500: '#e9b840',
          600: '#d49a28',
          700: '#b07820',
          800: '#8f6020',
          900: '#764f1e',
          950: '#44290d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.08)',
        'glass-lg': '0 16px 48px rgba(0, 0, 0, 0.12)',
        'glow': '0 0 20px rgba(217, 123, 28, 0.15)',
        'glow-lg': '0 0 40px rgba(217, 123, 28, 0.2)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
