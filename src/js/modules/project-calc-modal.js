// Экспортируем функцию инициализации модального окна калькулятора
export function projectCalcModal() {

  // Кнопка открытия модалки в хедере
  const btn = document.querySelector('.header__btn')

  // Кнопка открытия модалки в hero-блоке
  const btn2 = document.querySelector('.home-hero__btn-wrapper')

  // Само модальное окно (оверлей / фон)
  const modal = document.querySelector('.project-calc')

  // Внутренний контейнер модалки
  const modalInner = document.querySelector('.project-calc__inner')

  // Если какой-либо элемент не найден — прекращаем выполнение
  if (!btn || !modal || !modalInner) return


  // ───────────────
  // TOGGLE-ФУНКЦИЯ
  // ───────────────

  // Переключает состояние модального окна
  function modalToggle() {
    modal.classList.toggle('active')
    document.documentElement.classList.toggle('locked')
  }


  // ───────────────
  // ОБРАБОТЧИКИ СОБЫТИЙ
  // ───────────────

  // Открытие / закрытие модалки по кнопке в хедере
  btn.addEventListener('click', modalToggle)

  // Открытие / закрытие модалки по кнопке в hero-блоке
  btn2?.addEventListener('click', modalToggle)

  // Клик по фону модалки — закрывает её
  modal.addEventListener('click', modalToggle)

  // Клик по содержимому модалки — не закрывает её
  modalInner.addEventListener('click', event => event.stopPropagation())
}