export function suggestedHousesToggle() {
  // Получаем все пункты списка с предлагаемыми вариантами домов
  const suggestedOptionsItems = document.querySelectorAll('.suggested-options__list li')

  // Проходимся по каждому пункту списка
  suggestedOptionsItems.forEach(item => {
    // Кнопка раскрытия описания
    const button = item.querySelector('.suggested-options__list-btn')

    // Абзац с текстом, высоту которого будем анимировать
    const paragraph = item.querySelector('p')

    // Контейнер описания (обёртка)
    const desc = item.querySelector('.suggested-options__desc')

    // Обработчик клика по кнопке
    button.addEventListener('click', () => {
      // Переключаем активное состояние кнопки
      button.classList.toggle('suggested-options__list-btn--active')

      // Переключаем активное состояние всего пункта списка
      button.parentElement.classList.toggle('active')

      // Показываем / скрываем описание
      desc.classList.toggle('suggested-options__desc--disabled')

      // Управляем высотой абзаца для плавного раскрытия
      if (!paragraph.hasAttribute('style')) {
        // Если высота ещё не задана — раскрываем блок
        paragraph.style.height = `${paragraph.scrollHeight}px`
      } else {
        // Если стиль уже есть — сворачиваем блок
        paragraph.removeAttribute('style')
      }
    })
  })
}