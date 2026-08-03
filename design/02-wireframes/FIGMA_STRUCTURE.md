# PATINA — структура wireframes для Figma

Этап 2 пайплайна. Здесь каркас без финальных цветов и фото.  
Цель: быстро собрать файл в Figma и согласовать структуру с клиентом.

---

## 1. Создайте файл Figma

**Имя файла:** `PATINA — Wireframes`  
**Страницы (pages) внутри файла:**

| Page | Для чего |
|------|----------|
| `01 Desktop` | каркасы 1440 |
| `02 Mobile` | каркасы 390 |
| `03 User flow` | путь пользователя |
| `04 Notes` | комментарии / вопросы клиенту |

---

## 2. Размеры фреймов

| Устройство | Frame size | Название префикса |
|------------|------------|-------------------|
| Desktop | **1440 × 900** (или Auto height) | `D /` |
| Mobile | **390 × 844** (или Auto height) | `M /` |

Для длинных секций: высота Auto / Hug contents, ширина фиксированная.

---

## 3. Naming в Figma (скопируйте 1:1)

### Desktop — page `01 Desktop`

```text
D / 00 Splash
D / 01 Nav
D / 02 Hero — Variant A
D / 03 Hero — Variant B
D / 04 About — Text
D / 05 About — Showcase
D / 06 3D Bag — Assembled
D / 07 3D Bag — Exploded
D / 08 Services — Cards
D / 09 Portfolio — Before/After   (optional)
D / 10 Contact — Form
D / 11 Footer
D / 12 Modal — Lead / Legal
```

### Mobile — page `02 Mobile`

```text
M / 00 Splash
M / 01 Nav + Burger
M / 02 Hero
M / 03 About
M / 04 3D Bag
M / 05 Services — Cards vertical/scroll
M / 06 Contact
M / 07 Footer
M / 08 Mobile menu open
```

---

## 4. Что рисовать в каждом фрейме

Только серые блоки + подписи. Без текстур кожи, без финального лого-рендера.

### `00 Splash`
- По центру: квадрат/овал `[LOGO SEAL]`
- Снизу мелко: `hold → fade out`

### `01 Nav`
- Слева: `PATINA atelier`
- Центр: `Услуги · Работы · Процесс · Стоимость · Заказ`
- Справа: кнопка `[Оставить заявку]`

### `02 / 03 Hero`
- Фон: прямоугольник `[VIDEO]`
- Затемнение `[DIM]`
- Блок контента:
  - eyebrow: `Ручная работа — С 1980`
  - (Variant B) крупно: `PATINA`
  - 3 строки описания
  - CTA: `[Оставить заявку]` + `[Смотреть услуги]`
- Угол: переключатель `Вариант A | B`

### `04 About — Text`
- Eyebrow `О мастерской`
- H2 заголовок (2 строки)
- Lead `В PATINA ATELIER`
- Абзац текста
- Цитата
- Кнопка `[Узнать больше]`
- **Без блока статистики** (цифры убраны)

### `05 About — Showcase`
- 2 фото-плейсхолдера
- Текст справа/снизу
- Внизу: `PATINA` + `atelier`

### `06 3D Bag — Assembled`
- Viewport 100vh
- По центру: круг/прямоугольник `[3D BAG]`
- Подпись: `idle spin`
- Стрелка вниз: `scroll ↓ explode`

### `07 3D Bag — Exploded`
- Те же границы экрана
- 4 блока-детали разлетелись к краям:
  - `metal →`
  - `← plastic`
  - `stitches`
  - `body ↓`
- Подпись: `parts leave frame → next section`

### `08 Services`
- Горизонтальный ряд карточек (desktop) / вертикальный или swipe (mobile)
- Карточка:
  - `[IMG]`
  - tag
  - title
  - desc
  - meta цена/срок
  - link `Записаться`

Минимум 3–4 карточки-плейсхолдера.

### `09 Portfolio` (если оставляем)
- Заголовок
- Слайдер / карточки `до | после`

### `10 Contact`
- Заголовок + короткий текст
- Поля:
  - Имя
  - Телефон / мессенджер
  - Тип изделия
  - Сообщение
  - `[Отправить]`

### `11 Footer`
- Лого / название
- Навигация-ссылки
- Legal: privacy / delivery / offer
- Соцсети

### `12 Modal`
- Оверлей
- Карточка модалки: title + text + `[Закрыть]`

### `M / 08 Mobile menu open`
- Полноэкранный список ссылок
- Кнопка закрыть

---

## 5. User flow (page `03 User flow`)

Свяжите стрелками:

```text
Splash
  → Hero
    → About
      → 3D Bag (scroll explode)
        → Services
          → Contact / Modal Lead
            → Footer

Nav CTA ─────────────────────────→ Contact
Mobile Burger → Menu → любой якорь
```

Подписи на стрелках: `scroll`, `click`, `CTA`.

---

## 6. Компоненты-плейсхолдеры (чтобы ускорить)

В Figma создайте простые components:

| Component | Вид |
|-----------|-----|
| `wf/nav` | полоска шапки |
| `wf/btn-primary` | залитый прямоугольник + label |
| `wf/btn-ghost` | обводка + label |
| `wf/input` | поле формы |
| `wf/card-service` | img + text stack |
| `wf/logo-seal` | круг с текстом LOGO |
| `wf/section-label` | мелкий eyebrow |

Цвет wireframe: заливка `#D9D9D9` / обводка `#111` / текст `#111` на белом `#F5F5F5`.  
Не использовать золото и тёмный бренд на этом этапе.

---

## 7. Чеклист перед согласованием с клиентом

- [ ] Все desktop-фреймы из списка есть
- [ ] Все mobile-фреймы есть
- [ ] User flow нарисован
- [ ] 3D зона понятна (assembled + exploded)
- [ ] Статистики в About нет
- [ ] Главный CTA виден на Hero и Contact
- [ ] Заметки: что обязательно / что optional (Portfolio)

---

## 8. После Figma

1. Вставьте ссылку на файл сюда:  
   `design/02-wireframes/FIGMA_LINK.md`
2. (Опционально) экспорт PNG обзора → эта же папка
3. В `PIPELINE.md` / `pipeline.html` статус этапа 2 → `done`
4. Дальше этап 3 — UI Kit

---

## Быстрый старт в Figma (10 минут)

1. New file → rename `PATINA — Wireframes`
2. Создайте 4 pages (таблица выше)
3. На `01 Desktop` создайте frame 1440 и продублируйте по списку имён
4. Накидайте серые блоки по разделу 4
5. Повторите на mobile 390
6. На `03 User flow` соедините экраны

Локальный HTML-каркас для сверки:  
[wireframes.html](./wireframes.html) → `http://localhost:3000/design/02-wireframes/wireframes.html`
