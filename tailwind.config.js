/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rpg: {
          dark: '#0f172a',
          darker: '#0a0f1e',
          card: '#1e293b',
          border: '#334155',
          emerald: '#10b981',
          cyan: '#06b6d4',
          yellow: '#eab308',
          red: '#ef4444',
          text: '#e2e8f0',
          muted: '#64748b',
        },
      },
      fontFamily: {
        mono: ['RobotoMono', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 15px rgba(16, 185, 129, 0.4)',
        'neon-cyan': '0 0 15px rgba(6, 182, 212, 0.4)',
        'neon-yellow': '0 0 15px rgba(234, 179, 8, 0.4)',
      },
    },
  },
  plugins: [],
};
