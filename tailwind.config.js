/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          bg: '#070707',
          surface: '#0D0D0D',
          card: '#151515',
          soft: '#1C1C1C',
          border: '#292929',
        },
        bone: '#F5F5F5',
        ash: '#969696',
        red: {
          DEFAULT: '#E5092F',
          bright: '#FF1744',
        },
      },
      fontFamily: {
        display: ['Bebas Neue', 'Oswald', 'Impact', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        ultra: '0.2em',
        mega: '0.3em',
      },
      fontSize: {
        mega: ['clamp(4rem, 18vw, 22rem)', { lineHeight: '0.85', letterSpacing: '-0.02em' }],
        huge: ['clamp(3rem, 12vw, 14rem)', { lineHeight: '0.9', letterSpacing: '-0.01em' }],
        giant: ['clamp(2.5rem, 8vw, 9rem)', { lineHeight: '0.9' }],
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-right': 'slideRight 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(1.1)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
