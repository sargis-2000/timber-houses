export function houseCardDetailsShow() {
  // Блок с дополнительными деталями проекта
  const projectDetails = document.querySelector('.project-details')

  // MediaQuery: логика работает только на десктопе (от 1200px)
  const media = window.matchMedia('(min-width: 1200px)')

  // Блок с описанием в hero-секции
  const heroDesc = document.querySelector('.hero-desc')

  // Шапка сайта (нужна для корректного расчёта позиции)
  const header = document.querySelector('.header')

  // Если хотя бы один элемент не найден — выходим из функции
  if (!projectDetails || !heroDesc || !header) return

  // Вешаем обработчик прокрутки только для десктопной версии
  if (media.matches) {
    window.addEventListener('scroll', () => {
      /*
        Проверяем, прокрутил ли пользователь страницу ниже
        блока описания в hero-секции.

        Условие:
        scrollY >
        (верх heroDesc + его высота − высота header)

        То есть нижняя граница heroDesc
        ушла за верхнюю границу экрана
        с учётом фиксированной шапки.
      */
      const isActive =
        window.scrollY >
        heroDesc.offsetTop + heroDesc.offsetHeight - header.offsetHeight

      // Добавляем или убираем класс
      // в зависимости от положения прокрутки
      projectDetails.classList.toggle(
        'project-details--active',
        isActive
      )
    })
  }
}