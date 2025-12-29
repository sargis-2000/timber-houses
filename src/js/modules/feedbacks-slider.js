import { scrollTabIntoView } from "../utils/scrollTabIntoView.js"

export function feedbacksSlider() {
  // Получаем все кнопки управления отзывами
  // Каждая кнопка соответствует конкретному слайду
  const tabBtns = [...document.querySelectorAll('.feedbacks__btns-btn')]
  const tabContainer = document.querySelector('.feedbacks__btns')

  // Если хотя бы один элемент не найден — выходим
  if (!tabBtns.length || !tabContainer) return

  // Инициализация Swiper
  const swiper = new Swiper('.feedbacks__slider', {
    // Количество слайдов на экране рассчитывается автоматически
    slidesPerView: 'auto',

    // Расстояние между слайдами
    spaceBetween: 16,

    // Центрируем активный слайд
    centeredSlides: true,

    // События Swiper
    on: {
      // Срабатывает при инициализации слайдера
      init({ realIndex }) {
        // Делаем кнопку активной,
        // соответствующую стартовому слайду
        toggleTabBtn(realIndex)
      },

      // Срабатывает при смене слайда
      slideChange({ realIndex }) {
        // Ищем кнопку, которая сейчас активна
        const activeBtn = tabBtns.find(btn =>
          btn.classList.contains('feedbacks__btns-btn--active')
        )

        // Если активная кнопка найдена — убираем активный класс
        if (activeBtn) {
          activeBtn.classList.remove('feedbacks__btns-btn--active')
        }

        // Активируем кнопку,
        // соответствующую новому текущему слайду
        toggleTabBtn(realIndex)
      },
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

  function toggleTabBtn(index) {
    tabBtns[index].classList.toggle('feedbacks__btns-btn--active')
    scrollTabIntoView(tabBtns[index], tabContainer)
  }

  // Навешиваем клик на кнопки
  tabBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      // При клике по кнопке переключаемся
      // на соответствующий слайд
      swiper.slideTo(index)
      scrollTabIntoView(tabBtns[index], tabContainer)
    })
  })
}