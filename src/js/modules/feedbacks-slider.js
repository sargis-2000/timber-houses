export function feedbacksSlider() {
  // Получаем все кнопки управления отзывами
  // Каждая кнопка соответствует конкретному слайду
  const btns = [...document.querySelectorAll('.feedbacks__btns-btn')]

  // Если хотя бы один элемент не найден — выходим
  if (!btns) return

  // Инициализация Swiper
  const swiper = new Swiper('.feedbacks__slider', {
    // Количество слайдов на экране рассчитывается автоматически
    slidesPerView: 'auto',

    // Расстояние между слайдами
    spaceBetween: 16,

    // Центрируем активный слайд
    centeredSlides: true,

    // Начальный активный слайд (второй по счёту)
    initialSlide: 1,

    // События Swiper
    on: {
      // Срабатывает при инициализации слайдера
      init({ realIndex }) {
        // Делаем кнопку активной,
        // соответствующую стартовому слайду
        btns[realIndex]
          .classList.add('feedbacks__btns-btn--active')
      },

      // Срабатывает при смене слайда
      slideChange({ realIndex }) {
        // Ищем кнопку, которая сейчас активна
        const activeBtn = btns.find(btn =>
          btn.classList.contains('feedbacks__btns-btn--active')
        )

        // Если активная кнопка найдена — убираем активный класс
        if (activeBtn) {
          activeBtn.classList.remove('feedbacks__btns-btn--active')
        }

        // Активируем кнопку,
        // соответствующую новому текущему слайду
        btns[realIndex]
          .classList.toggle('feedbacks__btns-btn--active')
      }
    },

    // Адаптивные настройки
    breakpoints: {
      // Мобильные устройства
      320: {
        spaceBetween: 10,   // уменьшаем расстояние между слайдами
        slidesPerView: 1,   // показываем один слайд
        centeredSlides: false,
        initialSlide: 0,    // начинаем с первого слайда
      },

      // Планшеты
      768: {
        slidesPerView: 'auto',
        centeredSlides: false,
        initialSlide: 1,
      },

      // Десктоп
      1240: {
        spaceBetween: 16   // возвращаем стандартный отступ
      }
    }
  })

  // Навешиваем клик на кнопки
  btns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      // При клике по кнопке переключаемся
      // на соответствующий слайд
      swiper.slideTo(index)
    })
  })
}