# Timber Houses — Вёрстка

## 🚀 Быстрый старт

### Установка зависимостей
```bash
npm install
```

### Сборка CSS
```bash
npm run scss
```

### Режим разработки (автосборка при изменениях)
```bash
npm run scss:watch
```

---

## 📁 Структура проекта

```
timber-houses/
├── dist/                    # Скомпилированный CSS
│   └── home/
│       └── home.css
├── fonts/                   # Шрифты (Manrope)
├── images/                  # Изображения
│   ├── header/
│   ├── home-hero/
│   └── notification/
├── src/
│   ├── index.html           # Главная страница
│   ├── js/
│   │   ├── main.js          # Точка входа JS
│   │   └── modules/
│   │       ├── menu.js
│   │       └── project-calc-modal.js
│   └── scss/
│       ├── _base.scss
│       ├── _fonts.scss
│       ├── _variables.scss
│       ├── header/
│       ├── home/
│       ├── mixins/
│       └── notification/
└── package.json
```

---

## 🔧 Интеграция в Bitrix

### 1. Структура шаблона Bitrix

Скопируйте файлы в шаблон сайта:

```
/local/templates/timber/
├── template_styles.css      # ← dist/home/home.css
├── header.php               # ← Шапка из index.html
├── footer.php               # ← Подвал из index.html
├── images/                  # ← Папка images/
├── fonts/                   # ← Папка fonts/
└── js/
    └── scripts.js           # ← Объединённый JS (см. ниже)
```

### 2. Конвертация путей

Замените абсолютные пути на Bitrix-макросы:

```html
<!-- Было -->
<link rel="stylesheet" href="/dist/home/home.css">
<img src="/images/header/logo.svg">
<script src="./js/main.js" type="module"></script>

<!-- Стало -->
<link rel="stylesheet" href="<?=SITE_TEMPLATE_PATH?>/template_styles.css">
<img src="<?=SITE_TEMPLATE_PATH?>/images/header/logo.svg">
<script src="<?=SITE_TEMPLATE_PATH?>/js/scripts.js"></script>
```

### 3. JavaScript

Для Bitrix используйте готовый файл `src/js/scripts.js` (без ES6 модулей).

### 4. header.php (пример)

```php
<?php if(!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die(); ?>
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?$APPLICATION->ShowTitle()?></title>
  <?$APPLICATION->ShowHead()?>
  <link rel="stylesheet" href="<?=SITE_TEMPLATE_PATH?>/template_styles.css">
</head>
<body>
<?$APPLICATION->ShowPanel()?>

<!-- Notification -->
<div class="notification">
  <!-- ... -->
</div>

<!-- Header -->
<header class="header">
  <!-- ... -->
</header>

<main>
```

### 5. footer.php (пример)

```php
</main>

<script src="<?=SITE_TEMPLATE_PATH?>/js/scripts.js"></script>
</body>
</html>
```

### 6. Интеграция формы

Замените форму на компонент Bitrix:

```php
<?$APPLICATION->IncludeComponent(
  "bitrix:main.feedback",
  "project_calc",
  array(
    "EMAIL_TO" => "info@vdt43.ru",
    "OK_TEXT" => "Спасибо! Мы свяжемся с вами.",
    "REQUIRED_FIELDS" => array("NAME", "PHONE"),
  )
);?>
```

---

## 📋 Технологии

- **HTML5** — семантическая разметка
- **SCSS** — препроцессор стилей
- **Bootstrap 4.6.2** — сетка и утилиты
- **Vanilla JS** — без jQuery
- **BEM** — методология именования классов

---

## 🖥 Браузерная поддержка

- Chrome (последние 2 версии)
- Firefox (последние 2 версии)
- Safari (последние 2 версии)
- Edge (последние 2 версии)

---

## 📱 Брейкпоинты

| Устройство | Ширина |
|------------|--------|
| Desktop    | > 1070px |
| Tablet     | 651px — 1070px |
| Mobile     | ≤ 650px |

---

## 📞 Контакты разработчика

При возникновении вопросов по интеграции — обращайтесь.
