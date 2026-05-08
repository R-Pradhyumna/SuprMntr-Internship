/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './client/src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary:   '#C2652A',
        secondary: '#78706A',
        tertiary:  '#8C3C3C',
        neutral:   '#605850',
        ink:       '#2A2420',
        cream: {
          50:  '#FAF8F3',
          100: '#F5F0E8',
          200: '#EFEBE2',
          300: '#E8E3DA',
          400: '#DDD8CE',
          500: '#C8C2B8',
        },
      },
      fontFamily: {
        headline: ['"EB Garamond"', 'Georgia', 'serif'],
        body:     ['Manrope', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
      animation: {
        shimmer: 'shimmer 1.6s infinite linear',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-600px 0' },
          '100%': { backgroundPosition:  '600px 0' },
        },
      },
    },
  },
  plugins: [],
}
