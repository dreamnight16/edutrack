import type { Config } from 'tailwindcss';

/*
 * Design tokens live in public/vendor/dndl3/tokens.css and are consumed through
 * the component classes in public/vendor/dndl3/dndl.css. Re-declaring them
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
