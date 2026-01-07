export function weldingSelectionDescShow() {
  // Все пункты списка выбора сварки
  const items = document.querySelectorAll('.welding-selection__list li')

  // MediaQuery: логика должна работать только на десктопе
  const mediaQuery = window.matchMedia('(min-width: 1200px)')

  // Если элементов нет — выходим
  if (!items.length) return

  // Функция показа / скрытия описания
  function toggle(item) {
    // Переключаем активное состояние пункта
    item.classList.toggle('active')

    // Абзац с описанием внутри пункта
    const paragraph = item.querySelector('p')

    // Если пункт активен — раскрываем описание
    if (item.classList.contains('active')) {
      paragraph.style.height = `${paragraph.scrollHeight}px`
    } else {
      // Если пункт закрывается — убираем инлайн-стиль
      paragraph.removeAttribute('style')
    }
  }

  // Навешиваем hover-события на каждый пункт
  items.forEach(item => {
    item.addEventListener('mouseover', () => toggle(item))
    item.addEventListener('mouseout', () => toggle(item))
  })
}