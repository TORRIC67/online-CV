/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0F172A',
          bgLight: '#F5F6F7',      // soft off-white (not bright)
          surface: '#111C33',
          surfaceLight: '#FAFAFA', // soft card surface
          text: '#F8FAFC',
          textDark: '#1F2937',
          muted: '#94A3B8',
          mutedDark: '#5B6472',
          accent: '#38BDF8',
          accent2: '#10B981',
          border: '#1E2D45',
          borderLight: '#E6E7E9',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(56,189,248,0.15), 0 8px 30px rgba(56,189,248,0.12)',
        glowGreen: '0 0 0 1px rgba(16,185,129,0.15), 0 8px 30px rgba(16,185,129,0.12)',
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(to right, rgba(56,189,248,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.05) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
