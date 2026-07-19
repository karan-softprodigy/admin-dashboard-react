/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F5F6FA',
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#141B2D',
          soft: '#4B5468'
        },
        border: '#E4E6EF',
        indigo: {
          DEFAULT: '#4C5FD5',
          dark: '#3A47AD',
          soft: '#EEF0FD'
        },
        success: '#1E9E6B',
        warning: '#C98A1F',
        danger: '#D5493F',
        // dark mode surfaces
        dark: {
          canvas: '#0F1320',
          surface: '#171C2C',
          border: '#262C40'
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace']
      },
      boxShadow: {
        card: '0 1px 2px rgba(20, 27, 45, 0.06), 0 1px 0 rgba(20, 27, 45, 0.03)'
      }
    }
  },
  plugins: []
};
