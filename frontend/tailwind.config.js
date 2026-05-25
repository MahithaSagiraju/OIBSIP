/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#e94560',
        secondary: '#0f3460',
        dark: '#1a1a2e',
        accent: '#ffd700',
        card: '#16213e',
        lightCard: '#1e2a4a',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
