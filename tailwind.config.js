/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pg:      '#080812',
        surface: '#0D0D1E',
        lift:    '#141428',
        ink:     '#EEEEFF',
        sub:     '#7A7899',
        dim:     '#3D3B5C',
        edge:    '#191930',
        brand:   '#7C6EF8',
        'brand-light': '#A78BFA',
        accent:  '#0EA5E9',
        gold:    '#F59E0B',
        ok:      '#22C55E',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body:    ['"Inter"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%':      { opacity: 0 },
        },
        pulse2: {
          '0%, 100%': { opacity: 0.08 },
          '50%':      { opacity: 0.14 },
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.6s ease forwards',
        blink:    'blink 1s step-end infinite',
        pulse2:   'pulse2 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
