import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#060F1D',
          800: '#0A192F', // Primary background
          700: '#112240', // Secondary background
          600: '#233554', // Borders/Accents
        },
        slate: {
          400: '#8892B0', // Body text
          300: '#A8B2D1', // Subheadings
          200: '#CCD6F6', // Light text
          100: '#E6F1FF', // Headings
        },
        cyan: {
          DEFAULT: '#64FFDA', // Primary Accent
          hover: '#4CD1B3',
          glow: 'rgba(100, 255, 218, 0.15)',
        }
      },
      fontFamily: {
        oswald: ['var(--font-oswald)', 'sans-serif'],
        manrope: ['var(--font-manrope)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'blueprint': 'linear-gradient(rgba(100, 255, 218, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(100, 255, 218, 0.03) 1px, transparent 1px)',
        'blueprint-dense': 'linear-gradient(rgba(100, 255, 218, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(100, 255, 218, 0.05) 1px, transparent 1px)',
      },
      backgroundSize: {
        'blueprint': '40px 40px',
        'blueprint-dense': '20px 20px',
      },
      boxShadow: {
        'cyan-glow': '0 0 20px rgba(100, 255, 218, 0.15)',
        'cyan-glow-lg': '0 0 40px rgba(100, 255, 218, 0.25)',
      }
    },
  },
  plugins: [],
};
export default config;
