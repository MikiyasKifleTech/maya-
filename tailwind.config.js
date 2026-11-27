/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hello-kitty': {
          pink: '#F8A9C5',
          light: '#FFE5EB',
          primary: '#F4A0BC',
          border: '#C96F8D',
          text: '#C96F8D',
          brown: '#8B4513',
        }
      },
      fontFamily: {
        'fredoka': ['Fredoka', 'sans-serif'],
        'quicksand': ['Quicksand', 'sans-serif'],
        'dancing': ['Dancing Script', 'cursive'],
      },
      backgroundImage: {
        'hello-kitty': "url('data:image/svg+xml,%3Csvg width=\"200\" height=\"200\" viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg%3E%3Ccircle cx=\"100\" cy=\"50\" r=\"25\" fill=\"%23F4A0BC\"/%3E%3Ccircle cx=\"100\" cy=\"100\" r=\"45\" fill=\"white\"/%3E%3Cpath d=\"M85,85 Q100,75 115,85\" stroke=\"%23F4A0BC\" stroke-width=\"5\" fill=\"none\"/%3E%3Ccircle cx=\"80\" cy=\"85\" r=\"3\" fill=\"black\"/%3E%3Ccircle cx=\"120\" cy=\"85\" r=\"3\" fill=\"black\"/%3E%3Cpath d=\"M80,140 Q100,155 120,140\" stroke=\"%23F4A0BC\" stroke-width=\"4\" fill=\"none\"/%3E%3Ccircle cx=\"100\" cy=\"160\" r=\"8\" fill=\"%23F4A0BC\"/%3E%3C/g%3E%3C/svg%3E')",
      }
    },
  },
  plugins: [],
}