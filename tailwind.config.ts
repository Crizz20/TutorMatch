import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ground: '#F2F4EF',
        surface: '#FBFCF9',
        ink: '#17201C',
        muted: '#52605A',
        line: '#CDD5CF',
        action: {
          DEFAULT: '#1C4E66',
          hover: '#163F54',
        },
        marker: '#E7B53F',
        pine: '#1F5A43',
        ochre: '#825407',
        seal: '#9B332C',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
