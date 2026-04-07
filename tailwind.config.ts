import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#7C3AED',
          indigo: '#4F46E5',
          cyan: '#06B6D4',
          pink: '#EC4899',
          lime: '#84CC16',
          amber: '#F59E0B',
          rose: '#F43F5E',
        },
        surface: {
          1: '#12121E',
          2: '#1A1A2E',
          3: '#1E1E35',
          4: '#252540',
        },
        ink: {
          DEFAULT: '#E8E8F0',
          muted: '#8888AA',
          faint: '#5A5A7A',
        },
        border: {
          DEFAULT: '#2A2A45',
          bright: '#3A3A5C',
        }
      },
      fontFamily: {
        display: ['var(--font-space)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 15s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 15px rgba(124, 58, 237, 0.3)' },
          '50%': { opacity: '.7', boxShadow: '0 0 25px rgba(124, 58, 237, 0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}

export default config
