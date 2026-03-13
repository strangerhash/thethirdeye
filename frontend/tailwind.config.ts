import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#05070F',
        surface: '#0B0F1E',
        accent: '#00E5FF',
        accent2: '#7C3AED',
      },
    },
  },
  plugins: [],
};
export default config;
