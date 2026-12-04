/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        olive: {
          50: '#F5F4EE',
          100: '#EDE8D8',
          200: '#DDE0C4',
          300: '#C8B97A',
          400: '#A3A96F',
          500: '#8A9A5B',
          600: '#6B7A42',
          700: '#4A5C35',
          800: '#3B4A2F',
          900: '#2C3520',
          950: '#1E2617',
        },
        cream: {
          DEFAULT: '#F5F0E8',
          soft: '#F0EDE4',
        },
        gold: {
          DEFAULT: '#C8B97A',
          soft: '#D8CD9A',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.2)',
        'glass-soft': '0 4px 24px rgba(0, 0, 0, 0.12)',
        'glass-gold': '0 8px 32px rgba(200, 185, 122, 0.18)',
      },
      animation: {
        'float-slow': 'float 14s ease-in-out infinite',
        'float-slower': 'float 22s ease-in-out infinite reverse',
        'marquee': 'marquee 40s linear infinite',
        'pulse-badge': 'pulseBadge 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.06)' },
          '66%': { transform: 'translate(-25px, 20px) scale(0.96)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseBadge: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.75' },
        },
      },
    },
  },
  plugins: [],
};
