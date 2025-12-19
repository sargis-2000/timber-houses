// Экспортируем функцию инициализации модального окна калькулятора
export function projectCalcModal() {

  // Кнопка открытия модалки в хедере
  const btn = document.querySelector('.header__btn')

  // Кнопка открытия модалки в hero-блоке
  const btn2 = document.querySelector('.home-hero__btn-wrapper')

  // Само модальное окно (оверлей / фон)
  const modal = document.querySelector('.home-hero__modal')

  // Внутренний контейнер модалки
  const modalInner = document.querySelector('.home-hero__modal-inner')

  // Если какой-либо элемент не найден — прекращаем выполнение
  if (!btn || !btn2 || !modal || !modalInner) return


  // ───────────────
  // TOGGLE-ФУНКЦИЯ
  // ───────────────

  // Переключает состояние модального окна
  function modalToggle() {
    modal.classList.toggle('active')
  }


  // ───────────────
  // ОБРАБОТЧИКИ СОБЫТИЙ
  // ───────────────

  // Открытие / закрытие модалки по кнопке в хедере
  btn.addEventListener('click', modalToggle)

  // Открытие / закрытие модалки по кнопке в hero-блоке
  btn2.addEventListener('click', modalToggle)

  // Клик по фону модалки — закрывает её
  modal.addEventListener('click', modalToggle)

  // Клик по содержимому модалки — не закрывает её
  modalInner.addEventListener('click', event => event.stopPropagation())
}