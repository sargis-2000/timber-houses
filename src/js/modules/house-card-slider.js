export function houseCardSlider() {
  new Swiper('.hero-slider', {
    navigation: {
      prevEl: '.hero-slider__btn--prev',
      nextEl: '.hero-slider__btn--next',
    },

    pagination: {
      el: '.hero-slider-pagination',
      clickable: true
    }
  })
}