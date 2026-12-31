/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#1D3D52',
          'navy-dark': '#132A3A',
          'navy-light': '#29536E',
          teal: '#0095A4',
          'teal-dark': '#007682',
          'teal-light': '#00B8C8',
          surface: '#F4F8FA',
        },
        whatsapp: {
          DEFAULT: '#25D366',
          dark: '#19A84E',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['var(--font-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(29, 61, 82, 0.12)',
        elevated: '0 20px 45px -15px rgba(29, 61, 82, 0.22)',
        teal: '0 10px 28px -6px rgba(0, 149, 164, 0.4)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(37, 211, 102, 0.5)' },
          '70%': { boxShadow: '0 0 0 14px rgba(37, 211, 102, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(37, 211, 102, 0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.5s ease-out both',
        'pulse-ring': 'pulse-ring 2.6s infinite ease-out',
      },
    },
  },
  plugins: [],
};
