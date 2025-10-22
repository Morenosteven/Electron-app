/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/renderer/index.html', './src/renderer/src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95'
        },
        surface: {
          DEFAULT: '#0f172a',
          soft: 'rgba(255,255,255,0.06)',
          card: 'rgba(255,255,255,0.08)'
        }
      },
      fontFamily: {
        display: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'Noto Sans',
          'sans-serif'
        ],
        body: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'Noto Sans',
          'sans-serif'
        ]
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem'
      },
      boxShadow: {
        elevated:
          '0 1px 2px rgba(0,0,0,0.2), 0 8px 24px rgba(0,0,0,0.25), inset 0 0 0 1px rgba(255,255,255,0.04)'
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-2px)' }
        }
      },
      animation: {
        'floaty-slow': 'floaty 6s ease-in-out infinite'
      },
      backgroundImage: {
        'app-gradient':
          'radial-gradient(1200px 600px at -10% -20%, rgba(139,92,246,0.35) 0%, transparent 60%), radial-gradient(1000px 500px at 110% -10%, rgba(14,165,233,0.35) 0%, transparent 60%), linear-gradient(180deg, #0b1020 0%, #0a0f1a 100%)'
      }
    }
  },
  // @ts-ignore
  plugins: [require('@tailwindcss/typography')]
}
