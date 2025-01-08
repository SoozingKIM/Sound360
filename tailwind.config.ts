import { nextui } from '@nextui-org/react';
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}',
    // './node_modules/@nextui-org/theme/dist/components/pagination.js',
  ],
  theme: {
    screens: {
      '2xl': '1400px',
      xl: '1280px',
      lg: '1024px',
      md: '768px',
      sm: '640px',
    },
    extend: {
      fontFamily: {
        polysansBulky: ['var(--font-polysans-bulky)'],
        polysansMedian: ['var(--font-polysans-median)'],
        polysansNeutral: ['var(--font-polysans-neutral)'],
        polysansSlim: ['var(--font-polysans-slim)'],
      },
      colors: {
        background: 'var(--backgrounds)',
        foreground: 'var(--foreground)',
      },
    },
  },
  plugins: [nextui()],
  corePlugins: {
    // preflight: false,
  },
  darkMode: 'class',
};
export default config;
