/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx,html}'],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        'primary-600': '#2563eb',
        'primary-dark': '#1e40af',
        secondary: '#111827',
        accent: '#06b6d4',
        'bg-light': '#f8fafc',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(2,6,23,0.05)',
        md: '0 6px 18px rgba(2,6,23,0.08)',
        lg: '0 20px 40px rgba(2,6,23,0.12)'
      }
    },
  },
  plugins: [],
}
