/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        px: {
          bg:      '#08091a',
          surface: '#0d1424',
          card:    '#111827',
          border:  '#1e2d4a',
          green:   '#00ff88',
          cyan:    '#00d4ff',
          yellow:  '#ffd700',
          red:     '#ff4d4d',
          purple:  '#a78bfa',
          orange:  '#fb923c',
          muted:   '#64748b',
          text:    '#e2e8f0',
          dim:     '#94a3b8',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        px:       '0 0 0 1px #1e2d4a',
        'px-glow-green':  '0 0 12px #00ff8840, inset 0 0 12px #00ff8808',
        'px-glow-cyan':   '0 0 12px #00d4ff40, inset 0 0 12px #00d4ff08',
        'px-glow-yellow': '0 0 12px #ffd70040, inset 0 0 12px #ffd70008',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        blink: 'blink 1s step-end infinite',
        bob:   'bob 1.6s ease-in-out infinite',
      },
      keyframes: {
        blink: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0 } },
        bob:   { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-5px)' } },
      },
    },
  },
  plugins: [],
}
