/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Silvern Capital brand palette
        ink: '#0b1220',
        panel: '#111a2e',
        panel2: '#16213c',
        edge: '#22304f',
        silver: '#c7d0e0',
        muted: '#8a97b1',
        accent: '#5b8cff',
        accent2: '#37d3a0',
        warn: '#f4b740',
        danger: '#f06363',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
