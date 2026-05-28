/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        accent: '#F48847',
      },
      fontFamily: {
        body: ["'Source Sans 3'", 'sans-serif'],
      },
    },
  },
  plugins: [],
};
