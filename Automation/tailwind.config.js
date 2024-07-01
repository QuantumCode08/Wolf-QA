/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ["Montserrat"],
      },
      colors:{
        'mindera': "#FFD029"
      },
      backgroundImage:{
        'mindera-yellow': "url('/Mindera_Wallpaper_3.png')"
      },
      spacing:{
        '1/8': "12.5%",
      },
      screens:{
        'xs': "380px",
      }
    },
  },
  plugins: [],
};
