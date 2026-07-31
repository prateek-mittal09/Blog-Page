/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#2F6FED',
          text: '#1A1A1A',
          muted: '#7A7A7A',
          border: '#E7E7E7',
        },
      },
      maxWidth: {
        app: '480px',
      },
    },
  },
  plugins: [],
};
