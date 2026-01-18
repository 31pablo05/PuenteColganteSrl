/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        cereza: {
          primary: '#b5001a',
          dark: '#77071d',
        },
        valle: {
          primary: '#295d2b',
          dark: '#0b6130',
          light: '#3d8428',
        },
        terracota: '#852839',
        premium: {
          DEFAULT: '#fffbfc',
          light: '#fffefc',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
