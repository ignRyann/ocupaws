/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#eef7fb',
          100: '#d4ecf5',
          200: '#aad9eb',
          300: '#6cbedd',
          400: '#2d9ec7',
          500: '#1480a8',
          600: '#0D5F78',
          700: '#0d4e63',
          800: '#103f50',
          900: '#123545',
          950: '#0a2330',
        },
        aqua: {
          50:  '#f0fbfd',
          100: '#d8f4f9',
          200: '#b0e9f3',
          300: '#77d8ea',
          400: '#3bbfd8',
          500: '#2BB5CD',
          600: '#1a8ea5',
          700: '#1a7085',
          800: '#1d5c6d',
          900: '#1c4d5c',
          950: '#0d323e',
        },
        accent: {
          50:  '#f0fdf6',
          100: '#dcfce9',
          200: '#bbf7d3',
          300: '#86efb0',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        warm: {
          50:  '#faf9f6',
          100: '#f3f1eb',
          200: '#e8e4da',
          300: '#d5cfc0',
          400: '#bfb5a0',
          500: '#a89c84',
          600: '#8d7f6a',
          700: '#736655',
          800: '#5e5347',
          900: '#4d453c',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        '5xl': ['3rem',    { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        '6xl': ['3.75rem', { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        '7xl': ['4.5rem',  { lineHeight: '1.0',  letterSpacing: '-0.03em' }],
        '8xl': ['6rem',    { lineHeight: '0.95', letterSpacing: '-0.03em' }],
      },
      animation: {
        'fade-up':   'fadeUp 0.6s ease-out forwards',
        'fade-in':   'fadeIn 0.5s ease-out forwards',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'float':     'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%':      { opacity: '1',   transform: 'scale(1.03)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
      },
      boxShadow: {
        card:  '0 1px 3px 0 rgba(13,95,120,0.08), 0 4px 16px -2px rgba(13,95,120,0.06)',
        'card-hover': '0 4px 12px 0 rgba(13,95,120,0.12), 0 12px 40px -4px rgba(13,95,120,0.10)',
        glow:  '0 0 30px rgba(43,181,205,0.25)',
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #0a2330 0%, #0D5F78 50%, #103f50 100%)',
        'gradient-subtle': 'linear-gradient(180deg, #f8f7f3 0%, #ffffff 100%)',
      },
    },
  },
  plugins: [],
}
