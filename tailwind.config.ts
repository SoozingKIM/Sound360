import { heroui } from '@heroui/react';
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}',
    // './node_modules/@heroui/theme/dist/components/pagination.js',
  ],
  theme: {
    screens: {
      '2xl': '1400px',
      xl: '1280px',
      '2lg': '1130px',
      lg: '1024px',
      '2md': '930px',
      md: '768px',
      '2sm': '680px',
      sm: '640px',
    },
    extend: {
      fontFamily: {
        // dm_mono: ['var(--font-dm-mono'],
        polysansBulky: ['var(--font-polysans-bulky)'],
        polysansMedian: ['var(--font-polysans-median)'],
        polysansNeutral: ['var(--font-polysans-neutral)'],
        polysansSlim: ['var(--font-polysans-slim)'],
      },
      colors: {
        background: 'var(--backgrounds)',
        foreground: 'var(--foreground)',
      },
      boxShadow: {
        'card-inset':
          'rgba(255, 255, 255, 0.1) 0px 1px 1.1px 0px inset, rgba(0, 0, 0, 0.15) 0px -1px 4px 0px inset',
      },
      keyframes: {
        spinGradients: {
          '0%': { transform: 'rotate(0deg) scale(2)' },
          '100%': { transform: 'rotate(1turn) scale(2)' },
        },
        scrollWatcher: {
          '0%': { scale: '0 1' },
          '100%': { scale: '1 1' },
        },
        loopScroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(calc(-100% - 96px))' },
        },
        buttonBlinkPurple: {
          '0%, 100%': {
            backgroundColor: '#000000',
          },
          '50%': {
            backgroundColor: '#5832E4',
          },
        },
        buttonBlinkMint: {
          '0%, 100%': {
            backgroundColor: '#000000',
          },
          '50%': {
            backgroundColor: '#00E9F5',
          },
        },
        buttonBlinkGreen: {
          '0%, 100%': {
            backgroundColor: '#000000',
          },
          '50%': {
            backgroundColor: '#ADFF3E',
          },
        },
      },
      animation: {
        spinGradients: 'spinGradients 4s linear infinite',
        scrollWatcher: 'scrollWatcher linear',
        loopScroll: 'loopScroll 20s linear infinite',
        buttonBlinkPurple: 'buttonBlinkPurple 2s ease-in-out infinite',
        buttonBlinkMint: 'buttonBlinkMint 2s ease-in-out infinite',
        buttonBlinkGreen: 'buttonBlinkGreen 2s ease-in-out infinite',
      },
    },
  },
  plugins: [heroui()],
  corePlugins: {
    // preflight: false,
  },
  darkMode: 'class',
};
export default config;
