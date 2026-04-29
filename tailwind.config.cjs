/** @type {import('tailwindcss').Config} */

module.exports = {
   content: ['./src/**/*.{js,ts,vue}'],
   darkMode: 'media', // or 'class'
   fontFamily: {
      sans: ['Lato', 'sans-serif'],
      serif: ['serif'],
   },
   mode: 'jit',
   plugins: [],
   // specify other options here
   theme: {
      colors: {
         badass: '#bada55',
         current: 'currentColor',
         gray: {
            DEFAULT: '#c0ccda',
            dark: '#3c4858',
            darkest: '#1f2d3d',
            light: '#e0e6ed',
            lightest: '#f9fafc',
         },
         transparent: 'transparent',
      },
      extend: {
         colors: {
            primary: '#f2c12a',
            secondary: '#29b56a',
         },
         screens: {},
      },
      screens: {
         sm: '639px',
         // => @media (min-width: 640px) { ... }
         md: '767px',
         // => @media (min-width: 768px) { ... }
         lg: '1023px',
         // => @media (min-width: 1024px) { ... }
         xl: '1279px',
         // => @media (min-width: 1280px) { ... }
         xxl: '1535px',
         // => @media (min-width: 1536px) { ... }
      },
   },
};
