/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1220',
        sand: '#E8DCC8',
        terracotta: '#C2410C',
        surface: '#FFFFFF',
        border: '#D8CFB8',
        'text-muted': '#6B5B4B',
        success: '#1E7A46',
        error: '#B3261E',
      },
      fontFamily: {
        sans: ['"Cairo"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        arabic: ['"Cairo"', '"Segoe UI"', 'Tahoma', 'sans-serif'],
        display: ['"IBM Plex Sans Arabic"', '"Cairo"', 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.02em',
      },
    },
  },
  plugins: [],
}
