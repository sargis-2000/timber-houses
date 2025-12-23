export function designSlider() {
  // Получаем все кнопки табов и приводим NodeList к массиву
  const tabBtns = [...document.querySelectorAll('.design__btns-btn')]

  // Если хотя бы один элемент не найден — выходим
  if (!tabBtns) return

  // Инициализация Swiper
  const swiper = new Swiper('.design__slider', {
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
          btn.classList.contains('design__btns-btn--active')
        )

        // Если активная кнопка найдена — убираем активный класс
        if (activeBtn) {
          activeBtn.classList.remove('design__btns-btn--active')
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
    tabBtns[index].classList.toggle('design__btns-btn--active')
  }

  // Навешиваем обработчик клика на каждую кнопку таба
  tabBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      // При клике по табу переключаем Swiper
      // на соответствующий слайд
      swiper.slideTo(index)
    })
  })
}