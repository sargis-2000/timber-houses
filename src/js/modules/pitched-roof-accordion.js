export function pitchedRoofAccordion() {
  // Получаем все пункты списка аккордеона
  const accordionItems = [...document.querySelectorAll('.pitched-roof__list li')]

  // Если элементов нет — выходим из функции
  if (!accordionItems.length) return

  // Проходимся по каждому пункту аккордеона
  accordionItems.forEach(item => {
    // Иконка стрелки внутри пункта
    const icon = item.querySelector('.pitched-roof__arrow')

    // Абзац с текстом (контент аккордеона)
    const paragraph = item.querySelector('p')

    // ResizeObserver следит за изменением размеров абзаца
    // (например, если текст или шрифты подгрузились позже)
    const ro = new ResizeObserver(() => {
      // Если пункт открыт — пересчитываем его высоту
      if (item.classList.contains('active')) {
        item.style.height = `${item.scrollHeight}px`
      }
    })

    // Начинаем наблюдение за абзацем
    ro.observe(paragraph)

    // Вешаем обработчик клика на весь пункт списка
    item.addEventListener('click', () => {
      // Ищем уже открытый пункт аккордеона
      const openedItem = accordionItems.find(el => el.classList.contains('active'))

      // Если найден открытый пункт и это не текущий
      if (openedItem && openedItem !== item) {
        // Абзац ранее открытого пункта
        const openedItemParagraph = openedItem.querySelector('p')

        // Закрываем ранее открытый пункт
        openedItem.classList.remove('active')
        openedItem.querySelector('.pitched-roof__arrow')
          .classList.remove('pitched-roof__arrow--active')
        openedItemParagraph.classList.remove('active')

        // Сбрасываем инлайновые стили
        openedItem.removeAttribute('style')
        openedItemParagraph.removeAttribute('style')
      }

      // Переключаем состояние текущего пункта
      const isOpen = item.classList.toggle('active')

      // Переключаем состояние стрелки
      icon.classList.toggle('pitched-roof__arrow--active', isOpen)

      // Переключаем состояние контента
      paragraph.classList.toggle('active', isOpen)

      if (isOpen) {
        // Используем requestAnimationFrame,
        // чтобы браузер успел применить классы перед вычислением высоты
        requestAnimationFrame(() => {
          // Устанавливаем высоту пункта равной его содержимому
          item.style.height = `${item.scrollHeight}px`

          // Фиксируем минимальную высоту абзаца
          paragraph.style.minHeight = `${paragraph.scrollHeight}px`
        })
      } else {
        // Если пункт закрывается — удаляем инлайновые стили
        item.removeAttribute('style')
        paragraph.removeAttribute('style')
      }
    })
  })

  // При загрузке страницы автоматически открываем первый пункт
  window.addEventListener('load', () => accordionItems[0].click())
}