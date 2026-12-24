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
          900: '#050506',
          850: '#0A0A0C',
          800: '#121215',
          750: '#17171B',
          700: '#1F1F24',
          600: '#2A2A32',
        },
        cream: {
          50: '#FDFBF7',  // Pure light ivory surface
          100: '#FAF4EB', // Main warm cream band background (matches mockup)
          200: '#F4E9D8', // Cream service card background
          300: '#EAD8BE', // Hover card / soft gold border
          400: '#D9C09A', // Warm hairline border on cream
        },
        espresso: {
          950: '#14100B', // Deep dark ink on cream
          900: '#1E1812', // Primary dark heading on cream
          700: '#4A3E32', // Secondary body copy on cream
          500: '#766656', // Muted metadata on cream
        },
        gold: {
          50: '#FDF9F1',
          100: '#FAF0DF',
          200: '#F0D9B5', // Logo bright champagne highlight
          300: '#E5C38E', // Headline accent gold
          400: '#D6AE72', // Primary metallic gold
          500: '#C49556', // Mid-tone warm gold
          600: '#A97B3F', // Bronze shadow
          700: '#855E2D',
          900: '#3B2B17',
          950: '#1A130A',
        },
        ink: {
          50: '#F7F7FA',
          100: '#ECECF1',
          200: '#D4D4DC',
          300: '#A9A9B6',
          400: '#848494',
          500: '#646473',
          900: '#0A0A0C',
          950: '#000000',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Playfair Display', 'Georgia', 'serif'],
        editorial: ['Newsreader', 'Georgia', 'serif'],
      },
      boxShadow: {
        'subtle': '0 2px 10px -2px rgba(0, 0, 0, 0.35)',
        'card': '0 10px 30px -6px rgba(0, 0, 0, 0.55)',
        'cream-card': '0 4px 18px -4px rgba(30, 24, 18, 0.08)',
        'lifted': '0 20px 44px -8px rgba(0, 0, 0, 0.75), 0 0 24px -6px rgba(214, 174, 114, 0.14)',
        'gold-glow': '0 8px 28px -6px rgba(214, 174, 114, 0.32)',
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
