/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vermilion: {  // 朱砂红
          DEFAULT: '#C23531',
          light: '#D9544F',
          dark: '#9B2520',
        },
        bamboo: {     // 竹青绿
          DEFAULT: '#5B8C5A',
          light: '#7BA87A',
          dark: '#3D6B3C',
        },
        rice: {       // 宣纸白
          DEFAULT: '#F5F0E8',
          light: '#FAF7F2',
          dark: '#E8E0D0',
        },
        gold: {       // 哑光金
          DEFAULT: '#B8963E',
          light: '#D4B96A',
          dark: '#8C6E2E',
        },
        ink: {        // 墨色
          DEFAULT: '#2C2416',
          light: '#5C5240',
          dark: '#1A1408',
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', '"Source Han Serif SC"', '"SimSun"', 'serif'],
        sans: ['"Noto Sans SC"', '"Source Han Sans SC"', '"Microsoft YaHei"', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 1s ease-out',
        'ink-spread': 'inkSpread 2s ease-out forwards',
        'sprout': 'sprout 1.5s ease-out forwards',
        'leaf-rustle': 'leafRustle 3s ease-in-out infinite',
        'scroll-unfold': 'scrollUnfold 0.8s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        inkSpread: {
          '0%': { clipPath: 'circle(0% at 50% 50%)', opacity: '0' },
          '100%': { clipPath: 'circle(100% at 50% 50%)', opacity: '1' },
        },
        sprout: {
          '0%': { transform: 'scaleY(0)', opacity: '0' },
          '100%': { transform: 'scaleY(1)', opacity: '1' },
        },
        leafRustle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        scrollUnfold: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '100%': { transform: 'scaleY(1)', transformOrigin: 'top' },
        },
      },
    },
  },
  plugins: [],
}
