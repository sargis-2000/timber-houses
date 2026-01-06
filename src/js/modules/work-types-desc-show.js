export function workTypesDescShow() {
  const items = document.querySelectorAll('.work-types__list li')
  const media = window.matchMedia('(min-width: 1200px)')

  if (!items.length || !media.matches) return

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