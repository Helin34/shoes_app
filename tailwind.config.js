// tailwind.config.js


export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: "#4A69E2",
        yellow: "#FFA52F",
        white:{
            
            fa:"#FAFAFA"    
        },
       gray:{
        DEFAULT:"#E7E7E3",
        main:"#70706E",
        dark:"#232321",

       }
      },
      fontfamily:{
        sans:["Rubik","sans-serif"],
        open:["open","sans-serif"],
      }
    },
  },
  plugins: [],
}