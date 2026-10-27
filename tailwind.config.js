/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // New palette tokens
        lavender:       'var(--lavender)',
        'lavender-light': 'var(--lavender-light)',
        chartreuse:     'var(--chartreuse)',
        tomato:         'var(--tomato)',
        ink:            'var(--ink)',
        cream:          'var(--cream)',

        // Legacy tokens kept for migration safety
        'brand-blue':   'var(--lavender)',
        'brand-yellow': 'var(--chartreuse)',
        'brand-pink':   'var(--tomato)',
        'brand-dark':   'var(--ink)',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
        // Legacy aliases
        condensed: ['"Bricolage Grotesque Variable"', 'sans-serif'],
        bold:      ['"Bricolage Grotesque Variable"', 'sans-serif'],
        body:      ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'float':     'float 6s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'marquee':   'marquee-scroll 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
      },
      backgroundImage: {
        'gradient-lavender': 'linear-gradient(135deg, var(--lavender) 0%, var(--lavender-light) 100%)',
        'gradient-ink':      'linear-gradient(135deg, var(--ink) 0%, #2A2040 100%)',
        'gradient-hero':     'radial-gradient(ellipse at 60% 50%, var(--lavender) 0%, var(--ink) 70%)',
      },
      spacing: {
        'section': 'var(--section-pad)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out-circ': 'cubic-bezier(0.85, 0, 0.15, 1)',
      },
      zIndex: {
        'canvas': '0',
        'content': '10',
        'nav': '50',
        'cursor': '9999',
        'loader': '10000',
      },
    },
  },
  plugins: [],
}
