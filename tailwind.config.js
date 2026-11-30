/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./{app,components,src}/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        nunito: ['Nunito-Regular'],
        'nunito-bold': ['Nunito-Bold'],
        'nunito-light': ['Nunito-Light'],
      },
    },
  },
};
