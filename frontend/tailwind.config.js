/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surge: {
          orange: '#FF5A00',
          bright: '#FF7A1A',
          gold: '#FFB347',
          black: '#111111',
          charcoal: '#242424',
          surface: '#1A1A1A'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif']
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(0, -14px, 0) rotate(2deg)' }
        },
        floatReverse: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(0, 12px, 0) rotate(-2deg)' }
        },
        pageEnter: {
          '0%': { opacity: '0', transform: 'translate3d(0, 16px, 0) scale(0.988)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0) scale(1)' }
        },
        orbitSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        },
        orbitSpinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' }
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.95', transform: 'scale(1.06)' }
        }
      },
      animation: {
        'float-slow': 'floatSlow 6.5s ease-in-out infinite',
        'float-reverse': 'floatReverse 7.5s ease-in-out infinite',
        'page-enter': 'pageEnter 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
        'orbit-spin': 'orbitSpin 1.2s linear infinite',
        'orbit-slow': 'orbitSpin 22s linear infinite',
        'orbit-slow-reverse': 'orbitSpinReverse 28s linear infinite',
        'gradient-shift': 'gradientShift 5s ease infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
