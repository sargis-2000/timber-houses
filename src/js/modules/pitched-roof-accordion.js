export function pitchedRoofAccordion() {
  // Получаем все пункты списка аккордеона
  const accordionItems = [...document.querySelectorAll('.pitched-roof__list li')]

  // Если элементов нет — выходим из функции
  if (!accordionItems.length) return

  // Проходимся по каждому пункту аккордеона
  accordionItems.forEach(item => {
    // Вешаем обработчик клика на весь пункт списка
    item.addEventListener('click', () => {
      // Переключаем активное состояние пункта
      item.classList.toggle('active')

      // Если пункт активен — раскрываем его
      if (item.classList.contains('active')) {
        // Устанавливаем высоту равную полной высоте контента
        // для плавной анимации раскрытия
        item.style.height = `${item.scrollHeight}px`
      } else {
        // Если пункт закрывается — убираем инлайн-стиль
        // и возвращаем высоту к исходному значению
        item.removeAttribute('style')
      }
    })
  })
}