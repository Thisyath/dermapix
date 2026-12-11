/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'soft-yellow': '#F9E8A2',
        'light-aqua': '#B4E1EB',
        'sky-blue': '#95BDD7',
        'muted-blue': '#78A4CB',
        'link-blue': '#356286',
        'text-primary': '#263746',
        'text-secondary': '#5A6B7A',
        'off-white': '#F8FBFC',
        'border-default': '#E2E8F0',
        'warning-bg': '#FEFCBF',
        'warning-text': '#794714',
        'error-bg': '#FED7D7',
        'error-text': '#93000A',
        'success-bg': '#C6F6D5',
        'success-text': '#215638',
        'error': '#E53E3E',
        'success': '#38A169',
        'warning': '#DD6B20',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        card: '0px 2px 8px 0px rgba(38, 55, 70, 0.08)',
        'card-hover': '0px 4px 16px 0px rgba(38, 55, 70, 0.12)',
        'xl-soft': '0px 8px 32px 0px rgba(38, 55, 70, 0.16)',
        navbar: '0 2px 4px rgba(38, 55, 70, 0.06)',
      },
    },
  },
  plugins: [],
}
