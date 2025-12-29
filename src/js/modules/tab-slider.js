import { scrollTabIntoView } from "../utils/scrollTabIntoView.js"

export function tabSlider() {
  // Получаем все кнопки табов и приводим NodeList к массиву
  const tabBtns = [...document.querySelectorAll('.tab-slider__btns-btn')]
  const tabContainer = document.querySelector('.tab-slider__btns')

  // Если хотя бы один элемент не найден — выходим
  if (!tabBtns.length || !tabContainer) return
  


  // Инициализация Swiper
  const swiper = new Swiper('.tab-slider__slider', {
    // Направление слайдера по умолчанию — вертикальное
    direction: 'vertical',

    // События Swiper
    on: {
      // Срабатывает при инициализации слайдера
      init({ realIndex }) {
        // Активируем кнопку таба,
        // соответствующую текущему слайду
        toggleTabBtn(realIndex)
      },

      // Срабатывает при смене слайда
      slideChange({ realIndex }) {
        // Ищем кнопку, которая сейчас активна
        const activeBtn = tabBtns.find(btn =>
          btn.classList.contains('tab-slider__btns-btn--active')
        )

        // Если активная кнопка найдена — убираем активный класс
        if (activeBtn) {
          activeBtn.classList.remove('tab-slider__btns-btn--active')
        }

        // Активируем кнопку,
        // соответствующую новому текущему слайду
        toggleTabBtn(realIndex)
      }
    },

    // Адаптивные настройки
    breakpoints: {
      // Мобильные устройства
      320: {
        // На мобильных слайдер становится горизонтальным
        direction: 'horizontal',
      },

      // Планшеты и выше
      768: {
        // На более широких экранах снова вертикальный
        direction: 'vertical',
      }
    }
  })

  // Функция переключения активного состояния кнопки таба
  function toggleTabBtn(index) {
    tabBtns[index].classList.toggle('tab-slider__btns-btn--active')
    scrollTabIntoView(tabBtns[index], tabContainer)
  }

  // Навешиваем обработчик клика на каждую кнопку таба
  tabBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      // При клике по табу переключаем Swiper
      // на соответствующий слайд
      swiper.slideTo(index)
      scrollTabIntoView(tabBtns[index], tabContainer)
    })
  })
}