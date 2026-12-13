/** @type {import('tailwindcss').Config} */
import animate from 'tailwindcss-animate'
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Midnight navy — headings, dark panels and footer; lets the aqua accent pop
        primary: {
          50:  '#f2f6fb',
          100: '#e1eaf5',
          200: '#c5d5ea',
          300: '#9bb5d8',
          400: '#6a8fc0',
          500: '#4870a6',
          600: '#2f5689',
          700: '#24436d',
          800: '#1b3354',
          900: '#12233c',
          950: '#0a1526',
        },
        // Cobalt: the blue light vets use to read a fluorescein stain
        cobalt: {
          500: '#3150d6',
          700: '#1a2c8f',
          900: '#0d1760',
          950: '#070d3a',
        },
        // Cool off-white for alternating sections
        mist: '#f4f7fa',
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
      },
      fontFamily: {
        // Instrument Sans for reading; Newsreader for headings, a nod to the
        // journal pages a university research group lives in
        sans:    ['"Instrument Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Newsreader', 'Georgia', 'serif'],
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
        card:  '0 1px 3px 0 rgba(18,35,60,0.06), 0 4px 16px -2px rgba(18,35,60,0.06)',
        'card-hover': '0 4px 12px 0 rgba(18,35,60,0.10), 0 12px 40px -4px rgba(18,35,60,0.12)',
        glow:  '0 0 30px rgba(43,181,205,0.25)',
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #0a1526 0%, #1b3354 55%, #12233c 100%)',
        'gradient-subtle': 'linear-gradient(180deg, #f4f7fa 0%, #ffffff 100%)',
      },
    },
  },
  plugins: [animate],
}
