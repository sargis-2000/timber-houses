// Экспортируем функцию инициализации слайдера
export function profilesProducesSlider() {

  // Контейнер слайдера
  const slider = document.querySelector('.profiles-produced__slider');

  // Если слайдер отсутствует на странице — выходим
  if (!slider) return

  // Инициализация Swiper
  new Swiper(slider, {

    // Количество слайдов на экране
    // 'auto' — ширина берётся из CSS каждого слайда
    slidesPerView: 'auto',

    // Расстояние между слайдами по умолчанию (px)
    spaceBetween: 16,

    // Адаптивные настройки
    breakpoints: {

      // От 320px
      320: {
        spaceBetween: 8,
      },

      // От 768px
      768: {
        spaceBetween: 16,
      }
    }
  })
}