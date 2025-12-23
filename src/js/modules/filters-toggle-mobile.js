export function filtersToggleMobile() {
  // Кнопка открытия мобильных фильтров
  const filtersShowBtn = document.querySelector('.filters__show-btn-mobile')

  // Кнопка закрытия мобильных фильтров
  const filtersCloseBtn = document.querySelector('.filters__mobile-close')

  // Контейнер мобильных фильтров
  const filtersMobile = document.querySelector('.filters__mobile')

  // Если какой-либо элемент не найден — выходим из функции
  if (!filtersShowBtn || !filtersCloseBtn || !filtersMobile) return

  // Функция переключения состояния мобильных фильтров
  function toggleFiltersMobile() {
    // Добавляем / убираем класс активности
    filtersMobile.classList.toggle('filters__mobile--active')

    // Блокируем скролл страницы
    document.documentElement.classList.toggle('locked')
  }

  // Открываем фильтры по клику на кнопку "Показать"
  filtersShowBtn.addEventListener('click', toggleFiltersMobile)

  // Закрываем фильтры по клику на кнопку "Закрыть"
  filtersCloseBtn.addEventListener('click', toggleFiltersMobile)
}