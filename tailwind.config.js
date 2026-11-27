/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        corp: {
          50: '#F8F9FA',
          100: '#F1F3F5',
          200: '#E3E6EA',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F1E36',
          950: '#0A1424',
        },
        brand: {
          navy: '#0A2540',
          dark: '#0B1528',
          blue: '#1E40AF',
          accent: '#2563EB',
          hover: '#1D4ED8',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      maxWidth: {
        'site': '1200px',
      }
    },
  },
  plugins: [],
}
