import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        accent: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
          800: '#1E3A8A',
          900: '#1E1B4B',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease-out forwards',
        'float': 'float 20s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.15' },
          '25%': { transform: 'translate(30px, -20px) scale(1.2)', opacity: '0.25' },
          '50%': { transform: 'translate(-20px, 30px) scale(0.8)', opacity: '0.1' },
          '75%': { transform: 'translate(20px, 20px) scale(1.1)', opacity: '0.2' },
        },
      },
    },
  },
  plugins: [],
}
export default config
