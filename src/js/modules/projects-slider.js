export function projectsSlider(className) {
  // Собираем все заголовки слайдов в массив
  // Каждый заголовок соответствует конкретному слайду
  const sliderTitles = [...document.querySelectorAll(`${className} .projects-slider__title`)]

  if (!sliderTitles) return

  // Инициализация Swiper
  new Swiper(`${className}`, {
    // Настройки пагинации (точки)
    pagination: {
      el: `${className} .projects-slider__pagination`, // контейнер для пагинации
      clickable: true                     // возможность кликать по точкам
    },

    // Настройки стрелок навигации
    navigation: {
      prevEl: `${className} .projects-slider__btn--prev`, // кнопка "назад"
      nextEl: `${className} .projects-slider__btn--next`  // кнопка "вперёд"
    },

    // События Swiper
    on: {
      // Срабатывает при инициализации слайдера
      init({realIndex}) {
        // Добавляем активный класс заголовку
        // текущего (первого) слайда
        sliderTitles[realIndex]
          .classList.add('projects-slider__title--active')
      },

      // Срабатывает при смене слайда
      slideChange({realIndex}) {
        // Ищем заголовок, который сейчас активен
        const activeTitle = sliderTitles.find(title =>
          title.classList.contains('projects-slider__title--active')
        )

        // Если активный заголовок найден — убираем у него активный класс
        if (activeTitle) {
          activeTitle.classList.remove('projects-slider__title--active')
        }

        // Добавляем активный класс заголовку
        // нового текущего слайда
        sliderTitles[realIndex]
          .classList.add('projects-slider__title--active')
      },
    },

    // Адаптивные настройки
    breakpoints: {
      // Мобильные устройства
      320: {
        pagination: {
          el: '.projects-slider__pagination--mobile', // мобильная пагинация
          clickable: true
        },
      },

      // Планшеты и выше
      768: {
        pagination: {
          el: '.projects-slider__pagination', // десктопная пагинация
          clickable: true
        },
      },
    }
  })
}