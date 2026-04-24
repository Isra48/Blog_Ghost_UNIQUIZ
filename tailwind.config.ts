import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:               '#0c0e12',
        surface:          '#111318',
        'surface-2':      '#171a21',
        'surface-inset':  '#23262c',
        accent:           '#ef415d',
        'accent-hover':   '#d63651',
        muted:            '#7f838f',
        border:           'rgba(255, 255, 255, 0.08)',
        'text-primary':   '#f6f6fc',
        'text-secondary': '#aaabb0',
        success:          '#9dd6c5',
      },
      fontFamily: {
        sans:    ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        display: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm:   '8px',
        md:   '16px',
        lg:   '24px',
        xl:   '32px',
        card: '16px',
        chip: '9999px',
      },
      height: {
        nav: '64px',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          from: { transform: 'translateX(-8px)', opacity: '0' },
          to:   { transform: 'translateX(0)', opacity: '1' },
        },
      },
      animation: {
        'fade-in':  'fade-in 0.3s ease-out',
        'slide-in': 'slide-in 0.25s ease-out',
      },
    },
  },
};

export default config;
