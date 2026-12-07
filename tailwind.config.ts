import type { Config } from 'tailwindcss';

/*
 * Design tokens live in public/vendor/dndl/tokens.json and are consumed through
 * the component classes in public/vendor/dndl/css/dndl.css. Re-declaring them
 * as Tailwind colours would create a second source of truth.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
