import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter var', ...defaultTheme.fontFamily.sans],
        mono: ['Rajdhani', ...defaultTheme.fontFamily.mono],
      },
      
      colors: {
        // Primary emerald/green theme
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#145231',
          950: '#0c2e1b',
        },
      },
      
      animation: {
        blob: 'blob 7s infinite',
        'spin-slow': 'spin 3s linear infinite',
        'pulse-lg': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
      },
      
      transitionDuration: {
        '2000': '2000ms',
        '3000': '3000ms',
      },
      
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  
  plugins: [],
  
  // Performance optimization
  safelist: [
    // Dynamic classes used in components
    'from-emerald-500',
    'to-cyan-500',
    'text-emerald-300',
    'border-emerald-400',
  ],
  
  // Content layer optimization
  corePlugins: {
    // Disable unused core plugins for smaller bundle
    preflight: true,
  },
} satisfies Config