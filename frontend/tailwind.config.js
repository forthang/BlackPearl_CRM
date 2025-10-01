/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /**
         * Цветовая палитра обновлена в соответствии с пожеланиями заказчика.
         * Основной цвет — благородный золотой (#E9D27C) с вариациями для
         * подсветки и затемнения. Насыщенный тёмный фон обеспечивает
         * контраст, а светлый текст остаётся читаемым.
         */
        primary: {
          light: '#EDDB96',    // осветлённый вариант основного цвета
          DEFAULT: '#E9D27C',  // основной золотой цвет
          dark: '#BAA863',     // затемнённый вариант для ховеров и акцентов
        },
        background: '#0A0A0A',  // глубокий чёрный фон
        foreground: '#F5F5F5', // светлый цвет для текста
      },
      fontFamily: {
        /**
         * «display» используется для заголовков (Playfair Display),
         * «sans» — для основного текста (Inter).
         */
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};