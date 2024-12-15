import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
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
  plugins: [],
  corePlugins: {
    // preflight: false,
  },
};
export default config;
