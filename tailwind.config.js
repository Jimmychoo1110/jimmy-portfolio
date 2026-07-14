/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        kanit: ['Kanit', 'HarmonyOS Sans SC', 'Microsoft YaHei UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
