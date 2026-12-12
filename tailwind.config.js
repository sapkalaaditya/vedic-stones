/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    screens: {
      'sm': '640px',   // Mobile landscape / Small tablets
      'md': '768px',   // Tablets
      'lg': '1024px',  // Laptops / Desktops
      'xl': '1280px',  // Large Desktops
      '2xl': '1536px', // Extra large screens
    },
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        vedic: {
          dark: '#121212',
          black: '#0a0a0a',
          charcoal: '#1f2421',
          gold: '#c59b27',
          'gold-light': '#dfb76c',
          'gold-dark': '#9b7415',
          cream: '#faf7f2',
          border: '#e5e7eb',
          slate: '#27272a',
        },
        brand: {
          50: '#fdfbf7',
          100: '#f8f2e7',
          200: '#f0e2ca',
          300: '#e5cea5',
          400: '#d7b47b',
          500: '#c59b27',
          600: '#a67c1c',
          700: '#845d17',
          800: '#6d4c18',
          900: '#5a3f18',
          950: '#34210a',
        },
        primary: {
          light: '#27272a',
          DEFAULT: '#121212',
          dark: '#000000',
        },
        accent: {
          light: '#fef08a',
          DEFAULT: '#c59b27',
          dark: '#9b7415',
          glow: '#fbbf24',
        },
        surface: {
          light: '#ffffff',
          dark: '#0f172a',
          card: '#ffffff',
          'card-dark': '#18181b',
          muted: '#f9fafb',
          'muted-dark': '#121212',
        },
      },
      fontSize: {
        'caption-sm': ['0.8125rem', { lineHeight: '1.25', letterSpacing: '0.02em' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75', fontWeight: '400' }],
        'heading-sm': ['1.25rem', { lineHeight: '1.5', fontWeight: '600' }],
        'heading-md': ['1.75rem', { lineHeight: '1.3', fontWeight: '600' }],
        'heading-lg': ['2.25rem', { lineHeight: '1.25', fontWeight: '700' }],
        'heading-hero': ['3.25rem', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '800' }],
        'display-xl': ['4.25rem', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '800' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '88': '22rem',
        '112': '28rem',
        '128': '32rem',
        'section-sm': '3.5rem',
        'section-md': '5rem',
        'section-lg': '7rem',
      },
      boxShadow: {
        'card-soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'card-dark-soft': '0 4px 20px -2px rgba(0, 0, 0, 0.35)',
        'card-hover': '0 12px 30px -4px rgba(0, 0, 0, 0.1)',
        'glow-brand': '0 6px 20px -2px rgba(166, 124, 28, 0.35)',
        'glow-accent': '0 6px 20px -2px rgba(197, 155, 39, 0.35)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'slide-up': 'slide-up 0.25s ease-out',
      },
    },
  },
  plugins: [],
};
