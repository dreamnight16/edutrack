import type { Config } from 'tailwindcss';

/**
 * Tailwind stays available for future utility work, but all current styling
 * lives in src/app/globals.css and consumes the vendored DNDL 4.0 tokens from
 * public/vendor/dndl4/tokens.css.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
