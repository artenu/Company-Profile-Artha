import type { Config } from 'tailwindcss';

/**
 * Design tokens Artha Company.
 * - `artha-navy`  : warna utama brand (logo, heading, tombol utama)
 * - `artha-blue`  : aksen interaktif (link, highlight)
 * - `artha-sky`   : aksen terang untuk teks di atas latar gelap
 * - `artha-mist`  : latar lembut bernuansa brand
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        artha: {
          navy: {
            DEFAULT: '#002664',
            50: '#EEF3FB',
            100: '#D9E4F6',
            200: '#B3C8EC',
            300: '#7FA2DC',
            400: '#4B78C6',
            500: '#2353A8',
            600: '#0F3C88',
            700: '#002E78',
            800: '#002664',
            900: '#001A47',
            950: '#000F2E',
          },
          'navy-dark': '#001A47',
          blue: '#3A6BC5',
          sky: '#9DBEF5',
          mist: '#EEF3FB',
          ink: '#0B1B3A',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(0, 26, 71, 0.04), 0 8px 24px -8px rgba(0, 26, 71, 0.12)',
        card: '0 1px 2px rgba(0, 26, 71, 0.05), 0 18px 40px -18px rgba(0, 26, 71, 0.22)',
        lift: '0 30px 70px -28px rgba(0, 26, 71, 0.38)',
      },
      maxWidth: {
        prose: '44rem',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'translateY(8px) scale(0.98)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        progress: {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 0.3s ease-out both',
        'scale-in': 'scale-in 0.35s cubic-bezier(0.16, 1, 0.3, 1) both',
        progress: 'progress linear both',
      },
    },
  },
  plugins: [],
} satisfies Config;
