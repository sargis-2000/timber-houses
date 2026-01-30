export function setHeaderActive() {
  // Основной header сайта
  const header = document.querySelector('.header')

  const mq = window.matchMedia('(min-width: 651px)').matches

  // Блок меню (фиксируется при скролле)
  const menu = document.querySelector('.menu')

  // Модальное окно
  // которому тоже нужно поведение fixed
  const modals = document.querySelectorAll('.modal')

  const applicationSentModal = document.querySelector('.application-sent')

  // Если хотя бы один элемент не найден — выходим из функции
  if (!header || !menu || !modals.length || !applicationSentModal) return

  // Функция проверки положения страницы
  function toggle() {
    // Если страница прокручена хотя бы на 1px
    const isActive = window.scrollY > 0

    // Активируем / деактивируем стили хедера
    header.classList.toggle('header--active', isActive)

    // Фиксируем меню при скролле
    menu.classList.toggle('has-fixed', isActive)

    // Фиксируем калькулятор проекта при скролле
    modals.forEach(modal => {
      modal.classList.toggle('has-fixed', isActive && mq)
    })

    applicationSentModal.classList.toggle('has-fixed', isActive && mq)
  }

  // Проверяем состояние при прокрутке страницы
  window.addEventListener('scroll', toggle)

  // Проверяем состояние при загрузке страницы
  // (важно, если страница открылась уже со скроллом)
  window.addEventListener('load', toggle)
}