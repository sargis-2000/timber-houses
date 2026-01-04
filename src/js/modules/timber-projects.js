export function timberProjects() {
  new Swiper('.timber-projects__slider', {
    slidesPerView: 'auto',
    spaceBetween: 16,
    breakpoints: {
      320: {
        spaceBetween: 8,
      },

      1200: {
        spaceBetween: 16,
      }
    }
  })
}