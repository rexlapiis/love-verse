/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Font buat isi (Dashboard, teks panjang)
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        // Font buat Judul (The One Exception, Our Chronicles)
        serif: ['"Instrument Serif"', 'serif'],
        // Font buat kode/countdown
        mono: ['"Inter"', 'monospace'],
      }
    },
  },
  plugins: [
    require('@tailwindcss/line-clamp')
  ],
}
