/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#071A35',
          50: '#0a2347',
          100: '#0d2d5c',
          200: '#0f3470',
          300: '#071A35',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#D4AF37',
          light: '#E8CC6A',
          dark: '#B8952E',
          foreground: '#071A35',
        },
        gold: {
          100: '#FFF8E1',
          200: '#FFE082',
          300: '#FFD54F',
          400: '#FFCA28',
          500: '#D4AF37',
          600: '#B8952E',
          700: '#9C7B25',
        },
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        cormorant: ['var(--font-cormorant)', 'serif'],
        montserrat: ['var(--font-montserrat)', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #F5E17A 50%, #D4AF37 100%)',
        'dark-gradient': 'linear-gradient(180deg, #071A35 0%, #0a2347 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'fade-up': 'fadeUp 0.8s ease forwards',
        'fade-in': 'fadeIn 0.6s ease forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGold: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(212,175,55,0.3)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 40px rgba(212,175,55,0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      boxShadow: {
        'gold': '0 0 30px rgba(212,175,55,0.3)',
        'gold-lg': '0 0 60px rgba(212,175,55,0.4)',
        'luxury': '0 25px 80px rgba(0,0,0,0.5), 0 0 40px rgba(212,175,55,0.1)',
      },
    },
  },
  plugins: [],
}
