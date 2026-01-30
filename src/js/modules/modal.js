export function modal() {
  // Вешаем один глобальный обработчик кликов
  document.addEventListener('click', ({ target }) => {
    // Кнопка открытия модалки (элемент с data-modal)
    const openBtn = target.closest('[data-modal]')

    // Модалка (клик по фону)
    const modal = target.closest('.modal')

    // Внутренний контент модалки
    const inner = target.closest('.modal__inner')

    // Функция переключения состояния модалки
    const modalToggle = (currModal) => {
      currModal.classList.toggle('active')
      document.documentElement.classList.toggle('locked', currModal.classList.contains('active'))
    }

    // Если кликнули по кнопке открытия
    if (openBtn) {
      // Получаем селектор модалки из data-modal
      const currentModal = document.querySelector(`${openBtn.dataset.modal}`)
      // Открываем / закрываем нужную модалку
      modalToggle(currentModal)
      return
    }

    // Если клик внутри контента модалки — ничего не делаем
    if (inner) return

    // Если клик по фону модалки — закрываем её
    if (modal) {
      modalToggle(modal)
    }
  })
}