export function suggestedHousesToggle() {
  const suggestedOptionsItems = document.querySelectorAll('.suggested-options__list li')

  suggestedOptionsItems.forEach(item => {
    const button = item.querySelector('.suggested-options__list-btn')
    const paragraph = item.querySelector('p')
    const desc = item.querySelector('.suggested-options__desc')

    button.addEventListener('click', () => {
      button.classList.toggle('suggested-options__list-btn--active')
      button.parentElement.classList.toggle('active')
      desc.classList.toggle('suggested-options__desc--disabled')

      if (!paragraph.hasAttribute('style')) {
        paragraph.style.height = `${paragraph.scrollHeight}px`
      } else {
        paragraph.removeAttribute('style')
      }
    })
  })
}