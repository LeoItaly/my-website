/** @type {import('tailwindcss').Config} */
const token = (name) => `oklch(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        raised: token('raised'),
        line: token('line'),
        ink: token('ink'),
        muted: token('muted'),
        faint: token('faint'),
        signal: token('signal'),
        'on-signal': token('on-signal'),
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Albert Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(2.6rem, 1.2rem + 5vw, 5.4rem)', { lineHeight: '0.98', letterSpacing: '-0.035em' }],
        'display-l': ['clamp(2.1rem, 1.3rem + 3.2vw, 4.25rem)', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
        'display-m': ['clamp(1.6rem, 1.2rem + 1.5vw, 2.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-s': ['clamp(1.25rem, 1.1rem + 0.6vw, 1.6rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        lead: ['clamp(1.075rem, 1rem + 0.35vw, 1.3rem)', { lineHeight: '1.6' }],
      },
      maxWidth: {
        page: '1240px',
        prose: '68ch',
      },
      spacing: {
        gutter: 'clamp(1.25rem, 4vw, 3rem)',
        section: 'clamp(5rem, 3rem + 7vw, 10rem)',
      },
      transitionTimingFunction: {
        'out-quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
