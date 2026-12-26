# GoIT JavaScript 5.0 — ДЗ №11

Застосунок пошуку зображень за запитом. Основа:
[офіційний Vite-шаблон GoIT](https://github.com/goitacademy/goit-js-hw-template).
Використовує Axios, GLightbox, iziToast та спінер
[CSS Loaders](https://github.com/vineethtrv/css-loader) (див.
CSS-LOADERS-LICENSE).

## Запуск

На [GitHub Pages](https://maxgoddyk.github.io/goit-js-hw-11/) введіть
пошуковий запит, наприклад **coffee**. Використовується справжній Pixabay API.

Для локального запуску встановіть залежності (`npm ci`), задайте
`VITE_PIXABAY_API_KEY` у файлі `.env.local` та виконайте `npm run dev`.
Збірка: `npm run build`.

Ключ власного облікового запису Pixabay підставляється під час збірки через
секрет GitHub Actions `PIXABAY_API_KEY` і не зберігається у вихідному коді.
Клієнтський ключ доступний у браузері; для цієї навчальної роботи
використовується окремий безкоштовний ключ. Відповіді кешуються до 24 годин
у сесії браузера.

Для GitHub Pages у Settings → Pages вибрано **GitHub Actions**.
