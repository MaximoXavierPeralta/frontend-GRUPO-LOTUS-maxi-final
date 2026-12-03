/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        kiroku: {
          bg: '#07111f',
          sidebar: '#091629',
          surface: '#0b1728',
          card: '#10213a',
          'card-hover': '#18304d',
          border: '#1e3858',
          'border-light': '#315578',
          blue: {
            DEFAULT: '#3b82f6',
            light: '#60a5fa',
            dark: '#1d4ed8',
            glow: 'rgba(59, 130, 246, 0.25)',
          },
          lime: '#a3e635',
          gold: '#facc15',
          text: {
            primary: '#f8fafc',
            secondary: '#94a3b8',
            muted: '#64748b',
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
