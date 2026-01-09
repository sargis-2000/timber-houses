export function heatingTypesShow() {
  const items = document.querySelectorAll('.heating-types__list li')
  const mediaQuery = window.matchMedia('(min-width: 1200px)')

  if (!items.length || !mediaQuery) return

  function toggle(item) {
    item.classList.toggle('active')
    const paragraph = item.querySelector('p')

    if (item.classList.contains('active')) {
      paragraph.style.height = `${paragraph.scrollHeight}px`
    } else {
      paragraph.removeAttribute('style')
    }
  }

  items.forEach(item => {
    item.addEventListener('mouseover', () => toggle(item))
    item.addEventListener('mouseout', () => toggle(item))
  })
}