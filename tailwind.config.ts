import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./pages/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}','./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        green: { DEFAULT: '#00C97A', 50: '#E6FBF3', 100: '#C2F5E0', 600: '#00A865', 700: '#007A4A' },
        navy: { DEFAULT: '#0C1B2E', light: '#152640', muted: '#2A3F58' },
        cream: { DEFAULT: '#F9F8F5', dark: '#F2F0EA' },
        stone: { DEFAULT: '#8C8880', light: '#B8B5B0' },
      },
      fontFamily: {
        serif: ['Cormorant Garamond','Georgia','serif'],
        sans: ['DM Sans','sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
