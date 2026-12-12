/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#3182CE',
          'blue-deep': '#2563EB',
          purple: '#9333EA',
          'purple-deep': '#302080',
        },
        ink: '#172033',
        muted: '#64748B',
        canvas: '#F8FAFC',
      },
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #3182CE 0%, #2563EB 45%, #9333EA 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(49,130,206,0.10) 0%, rgba(147,51,234,0.10) 100%)',
      },
      boxShadow: {
        soft: '0 2px 4px rgba(23,32,51,0.04), 0 12px 32px rgba(23,32,51,0.08)',
        lifted: '0 4px 8px rgba(23,32,51,0.06), 0 24px 56px rgba(23,32,51,0.12)',
        'brand-glow': '0 24px 80px rgba(49,130,206,0.35), 0 24px 120px rgba(147,51,234,0.25)',
        'card-hover': '0 8px 16px rgba(23,32,51,0.08), 0 32px 64px rgba(23,32,51,0.14)',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'float-slower': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(10px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'float-slower': 'float-slower 8s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
