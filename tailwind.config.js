/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#000000',
        obsidian: {
          950: '#000000',
          900: '#000000',
          850: '#030304',
          800: '#08080A',
          750: '#14141C',
          700: '#191922',
          600: '#242430',
          500: '#323241',
        },
        gold: {
          50: '#FDF9F1',
          100: '#FAF0DF',
          200: '#EED7AD', // Logo specular highlight
          300: '#E7CA9E', // Logo brushed champagne highlight
          400: '#D9B482', // Primary luminous champagne gold
          500: '#C89B62', // Mid-tone metallic gold
          600: '#B68B56', // Logo warm bronze shadow
          700: '#8F6A3D', // Deep antique bronze
          800: '#634828',
          900: '#3B2B17',
          950: '#1C140B',
        },
        ink: {
          50: '#F7F7FA',
          100: '#ECECF1',
          200: '#D4D4DC',
          300: '#A9A9B6',
          400: '#848494',
          500: '#646473',
          600: '#494956',
          700: '#32323D',
          800: '#202028',
          900: '#0A0A0C',
          950: '#08080B',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Playfair Display', 'Georgia', 'serif'],
        editorial: ['Newsreader', 'Georgia', 'serif'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.45), 0 1px 2px -1px rgba(0, 0, 0, 0.35)',
        'card': '0 10px 30px -6px rgba(0, 0, 0, 0.65), 0 2px 8px -2px rgba(0, 0, 0, 0.4)',
        'lifted': '0 20px 44px -8px rgba(0, 0, 0, 0.75), 0 0 24px -6px rgba(217, 180, 130, 0.12)',
        'gold-glow': '0 8px 28px -6px rgba(217, 180, 130, 0.28)',
      },
      animation: {
        'marquee': 'marquee 32s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
