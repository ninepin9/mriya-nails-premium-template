# Mobile responsive audit

Перевірені та посилені зони:

- Глобально вимкнено горизонтальний overflow у `app/globals.css`.
- Header має обмеження ширини логотипа й не ламається з довгим текстом.
- Mobile burger menu відкривається окремим компактним блоком з великими tap targets.
- Booking modal має `max-height`, внутрішній scroll і компактні кнопки для малих екранів.
- Hero title зменшено на телефонах, social proof стає однією колонкою на дуже вузьких екранах.
- Services cards залишаються однією колонкою на mobile.
- Prices tabs мають горизонтальний scroll без розтягування сторінки.
- Gallery має одну колонку на телефонах і не створює горизонтальний scroll.
- Reviews slider має mobile-friendly controls.
- Contact cards переходять в одну колонку.
- Google-мапа має стабільну mobile-height.
- Footer переходить у вертикальну структуру.
- Admin dashboard має mobile top menu замість sidebar, full-width action buttons і single-column forms.
- Image upload blocks мають вертикальну структуру на mobile й комфортні кнопки.

Рекомендовані ручні viewport checks перед продажем:

```text
360 x 740
390 x 844
430 x 932
768 x 1024
1440 x 900
```
