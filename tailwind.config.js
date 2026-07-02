/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Noto Sans TC"',
          '"PingFang TC"',
          '"Microsoft JhengHei"',
          'system-ui',
          'sans-serif',
        ],
        serif: ['"Noto Serif TC"', '"Songti TC"', 'serif'],
      },
      colors: {
        jade: '#7FBFAE',
        celadon: '#CFE6DF',
        porcelain: '#2E79A8',
        rice: '#F8F4EA',
        gold: '#D7B76A',
        bronze: '#557C6D',
        mist: '#D7DADD',
        ink: '#173F3A',
      },
      boxShadow: {
        proposal: '0 24px 70px rgba(23, 63, 58, 0.12)',
        lift: '0 18px 50px rgba(46, 121, 168, 0.15)',
      },
    },
  },
  plugins: [],
};
