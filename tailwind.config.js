/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#F1771E', 700: '#e86c12' },
        pill: '#E9F1FF',
      },
      borderRadius: { '2.5xl': '1.25rem' },
      boxShadow: { soft: '0 10px 35px rgba(2,6,23,.08)' },
      fontFamily: {
        cairo: ["Cairo", "sans-serif"], // <--- register Cairo
      },
    },
  },
  plugins: [],
};
