export function houseCardSlider() {
  // Инициализация Swiper для слайдера в hero-блоке карточки дома
  new Swiper('.hero-slider', {
    // Стрелки навигации
    navigation: {
      // Кнопка переключения на предыдущий слайд
      prevEl: '.hero-slider__btn--prev',

      // Кнопка переключения на следующий слайд
      nextEl: '.hero-slider__btn--next',
    },

    // Пагинация (точки под слайдером)
    pagination: {
      // Контейнер для пагинации
      el: '.hero-slider-pagination',

      // Возможность кликать по точкам
      clickable: true
    }
  })
}