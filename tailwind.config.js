/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 80% 50%)',
        accent: 'hsl(170 80% 45%)',
        bg: 'hsl(210 40% 12%)',
        surface: 'hsl(210 40% 15%)',
        text: 'hsl(210 20% 95%)',
        muted: 'hsl(210 20% 75%)',
      },
      fontFamily: {
        mono: ['Monaco', 'Menlo', 'Ubuntu Mono', 'monospace'],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '20px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 40%, 12%, 0.2)',
        'modal': '0 8px 24px hsla(210, 40%, 12%, 0.3)',
      },
    },
  },
  plugins: [],
}