/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [
    // Tailwind v3.3+ includes line-clamp by default, so this plugin is no longer needed.
  ],
};
