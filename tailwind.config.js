/** @type {import('tailwindcss').Config} */
export default{
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      // Konfigurasi Font yang tadi
      fontFamily: {
        sans: ['"Manrope"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      // Konfigurasi Warna Khusus "NF"
      colors: {
        nf: {
          green: '#74d800',       // Main Accent?
          blue: '#0066cc',        // Primary Action / Link
          red: '#f04444',
          black: '#000000',       // Pure Black
          white: '#ffffff',       // Pure White
          semiblack: '#0a0a0a',   // Dark Text
          softblack: '#737373',
          semiwhite: '#ededed',   // Backgrounds / Borders
          borderblack: '#c5c5c5', // Darker Borders
          primary: { 50: '#eff6ff', 100: '#dbeafe', 500: '#3b82f6', 600: '#2563eb', 900: '#1e3a8a' }
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}