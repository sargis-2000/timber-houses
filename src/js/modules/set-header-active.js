export function setHeaderActive() {
  // Основной header сайта
  const header = document.querySelector('.header')

  // Блок меню (фиксируется при скролле)
  const menu = document.querySelector('.menu')

  // Модальное окно / блок калькулятора проекта
  // которому тоже нужно поведение fixed
  const projectCalcModal = document.querySelector('.project-calc')

  // Если хотя бы один элемент не найден — выходим из функции
  if (!header || !menu || !projectCalcModal) return

  // Функция проверки положения страницы
  function toggle() {
    // Если страница прокручена хотя бы на 1px
    const isActive = window.scrollY > 0

    // Активируем / деактивируем стили хедера
    header.classList.toggle('header--active', isActive)

    // Фиксируем меню при скролле
    menu.classList.toggle('has-fixed', isActive)

    // Фиксируем калькулятор проекта при скролле
    projectCalcModal.classList.toggle('has-fixed', isActive)
  }

  // Проверяем состояние при прокрутке страницы
  window.addEventListener('scroll', toggle)

  // Проверяем состояние при загрузке страницы
  // (важно, если страница открылась уже со скроллом)
  window.addEventListener('load', toggle)
}