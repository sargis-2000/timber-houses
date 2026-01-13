export function questionAccordion() {
  // Получаем все пункты списка вопросов
  const accordionItems = document.querySelectorAll('.questions__list li')

  // Если список пуст — выходим из функции
  if (!accordionItems.length) return

  // Проходим по каждому пункту
  accordionItems.forEach(item => {
    item.addEventListener('click', () => {
      // Абзац с ответом
      const paragraph = item.querySelector('p')

      // Иконка кнопки (например, плюс/минус)
      const icon = item.querySelector('span')

      // Переключаем активные классы
      icon.classList.toggle('btn-link-circle--active')
      paragraph.classList.toggle('active')

      // Если ответ открыт — задаём высоту для анимации
      if (
        paragraph.classList.contains('active') &&
        icon.classList.contains('btn-link-circle--active')
      ) {
        paragraph.style.height = `${paragraph.scrollHeight}px`
      } else {
        // Если ответ закрыт — убираем инлайн-стиль
        paragraph.removeAttribute('style')
      }
    })
  })

  window.addEventListener('load', () => accordionItems[0].click())
}