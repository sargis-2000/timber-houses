export function professionalSolutionsCardToggle() {
  const cards = document.querySelectorAll('.professional-solutions__list li')

  function toggle(card) {
    const paragraph = card.querySelector('p')
    paragraph.classList.toggle('active')

    if (paragraph.classList.contains('active')) {
      paragraph.style.height = `${paragraph.scrollHeight}px`
    } else {
      paragraph.removeAttribute('style')
    }
  }

  cards.forEach(card => {
    card.addEventListener('mouseover', () => toggle(card))
    card.addEventListener('mouseout', () => toggle(card))
  })
}