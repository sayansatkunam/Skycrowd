import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./pages/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}','./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0F4D3C',
          50: '#F0F7F4',
          100: '#D9EBE2',
          200: '#A8D1BD',
          300: '#74B294',
          400: '#3F8E69',
          500: '#1F6F50',
          600: '#0F4D3C',
          700: '#0B3D2F',
          800: '#082C22',
          900: '#051B14',
        },
        ink: { DEFAULT: '#0E1414', soft: '#2A2F2F', muted: '#5A6262', mute2: '#8A9090' },
        cream: { DEFAULT: '#FAFAF7', warm: '#F5F4EE', soft: '#F0EFE8' },
        line: { DEFAULT: '#E8E6DE', soft: '#F0EFE8', dark: '#D5D3CB' },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", 'Georgia', 'serif'],
        sans: ["'Inter'", 'system-ui', 'sans-serif'],
        mono: ["'JetBrains Mono'", 'monospace'],
      },
      animation: {
        'fade-up': 'fu .8s cubic-bezier(.16,1,.3,1) forwards',
        'fade-in': 'fi .6s ease forwards',
      },
      keyframes: {
        fu: { '0%': { opacity: '0', transform: 'translateY(28px)' }, '100%': { opacity: '1', transform: 'none' } },
        fi: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
      },
    },
  },
  plugins: [],
}
export default config
