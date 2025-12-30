export function houseCardDetailsShow() {
  // Блок с дополнительными деталями проекта
  const projectDetails = document.querySelector('.project-details')

  // Блок с описанием в hero-секции
  const heroDesc = document.querySelector('.hero-desc')

  // Шапка сайта (нужна для корректного расчёта позиции)
  const header = document.querySelector('.header')

  // Если хотя бы один элемент не найден — выходим
  if (!projectDetails || !heroDesc || !header) return

  // Слушаем событие прокрутки страницы
  window.addEventListener('scroll', () => {
    /*
      Проверяем, прокрутил ли пользователь страницу ниже
      блока описания в hero-секции.

      Условие:
      scrollY > (верх heroDesc + его высота − высота шапки)

      Это значит, что нижняя граница heroDesc
      ушла за верх экрана (с учётом фиксированного header).
    */
    const isActive =
      window.scrollY >
      heroDesc.offsetTop + heroDesc.offsetHeight - header.offsetHeight

    // В зависимости от условия добавляем или убираем класс
    projectDetails.classList.toggle(
      'project-details--active',
      isActive
    )
  })
}