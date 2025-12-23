export function filtersToggle() {
  // Основной контейнер фильтров
  const filtersRow = document.querySelector('.filters')

  // Кнопка «Показать все фильтры»
  const filtersShowBtn = document.querySelector('.filters__show-btn')

  // Кнопка «Свернуть фильтры»
  const filtersCollapseBtn = document.querySelector('.filters__collapse-btn')

  // Все пункты списка фильтров
  const filtersListItems = [...document.querySelectorAll('.filters__list li')]

  // Если какой-то из элементов не найден — выходим из функции
  if (!filtersRow || !filtersShowBtn || !filtersCollapseBtn || !filtersListItems) return

  // Функция переключения состояния фильтров
  function toggle() {
    // Берём элементы фильтров, начиная с 4-го (индекс > 2)
    // Первые три остаются всегда видимыми
    const items = filtersListItems.filter((_, index) => index > 2)

    // Показываем / скрываем дополнительные фильтры
    items.forEach(item => item.classList.toggle('disabled'))

    // Переключаем активное состояние контейнера фильтров
    filtersRow.classList.toggle('filters--active')

    // Управляем доступностью кнопок
    filtersCollapseBtn.classList.toggle('filters__collapse-btn--disabled')
    filtersShowBtn.classList.toggle('filters__show-btn--disabled')
  }

  // По клику на кнопку «Показать»
  filtersShowBtn.addEventListener('click', toggle)

  // По клику на кнопку «Свернуть»
  filtersCollapseBtn.addEventListener('click', toggle)
}