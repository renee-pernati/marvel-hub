/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0A0A10',
        panel: '#13131C',
        'panel-light': '#1C1C2A',
        'panel-border': '#2A2A3C',
        paper: '#F3EFE4',
        ink: '#16161F',
        comic: {
          DEFAULT: '#E5332B',
          dark: '#B8251F',
          light: '#FF5048',
        },
        gold: {
          DEFAULT: '#F2B705',
          dark: '#C99404',
        },
        vibranium: {
          DEFAULT: '#6C4CE0',
          dark: '#4F35AD',
          light: '#8B6FF0',
        },
        steel: '#8E8EA0',
      },
      fontFamily: {
        display: ['"Anton"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        halftone: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
        'hero-gradient': 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(108,76,224,0.35), transparent), radial-gradient(ellipse 60% 50% at 90% 10%, rgba(229,51,43,0.25), transparent)',
      },
      backgroundSize: {
        halftone: '6px 6px',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(108,76,224,0.5)',
        'glow-red': '0 0 30px -8px rgba(229,51,43,0.6)',
        'glow-gold': '0 0 30px -8px rgba(242,183,5,0.5)',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        flicker: {
          '0%, 100%': { opacity: 1 },
          '92%': { opacity: 1 },
          '93%': { opacity: 0.4 },
          '94%': { opacity: 1 },
        },
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: 0.8 },
          '70%': { transform: 'scale(1.3)', opacity: 0 },
          '100%': { transform: 'scale(1.3)', opacity: 0 },
        },
      },
      animation: {
        scanline: 'scanline 2.4s linear infinite',
        flicker: 'flicker 4s linear infinite',
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        marquee: 'marquee 30s linear infinite',
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite',
      },
    },
  },
  plugins: [],
}
