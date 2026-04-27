/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a', // Slate 900
        secondary: '#64748b', // Slate 500
        accent: {
          DEFAULT: '#10b981', // Emerald 500 (Green)
          dark: '#059669', // Emerald 600
          light: '#34d399', // Emerald 400
          soft: '#ecfdf5', // Emerald 50
        },
        border: '#e2e8f0', // Slate 200
        bg: '#f8fafc', // Slate 50
        surface: '#ffffff',
        muted: '#94a3b8', // Slate 400
        faint: '#cbd5e1', // Slate 300
        // Project specific colors for charts
        evergreen: '#10b981',
        amberwave: '#3b82f6',
        rollingtide: '#f43f5e',
        starflight: '#8b5cf6',
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
