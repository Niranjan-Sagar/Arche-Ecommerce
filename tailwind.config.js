/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink:        '#0d0d0d',
        'ink-soft': '#161616',
        cream:      '#f2ece0',
        'cream-dim':'#b8af9e',
        gold:       '#c8a951',
        'gold-lt':  '#e2c97e',
        rust:       '#b84f2e',
        sage:       '#5d7050',
        mist:       '#e4ebe5',
        border:     'rgba(200,169,81,0.22)',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['"Syne"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        'marquee':   'marquee 28s linear infinite',
        'float':     'float 5s ease-in-out infinite',
        'fade-up':   'fadeUp 0.65s ease forwards',
        'slide-in':  'slideIn 0.5s cubic-bezier(0.25,0.46,0.45,0.94) forwards',
        'shimmer':   'shimmer 1.8s ease-in-out infinite',
      },
      keyframes: {
        marquee:  { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        float:    { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-12px)' } },
        fadeUp:   { from: { opacity: '0', transform: 'translateY(28px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideIn:  { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
        shimmer:  { '0%,100%': { opacity: '0.4' }, '50%': { opacity: '0.9' } },
      },
    },
  },
  plugins: [],
}
