export function roofingMaterialsShow() {
  const roofingListItems = document.querySelectorAll('.roofing-materials__list li')
  const media = window.matchMedia('(min-width: 1200px)')

  if (media.matches) {
    function toggleParagraph(item) {
      const paragraph = item.querySelector('p')
      item.classList.toggle('active')

      if (item.classList.contains('active')) {
        paragraph.style.height = `${paragraph.scrollHeight}px`
      } else {
        paragraph.removeAttribute('style')
      }
    }

    roofingListItems.forEach(item => {
      item.addEventListener('mouseover', () => toggleParagraph(item))
      item.addEventListener('mouseout', () => toggleParagraph(item))
    })
  }
}