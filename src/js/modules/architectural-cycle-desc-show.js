export function architecturalCycleDescShow() {
  const items = document.querySelectorAll('.architectural-cycle__list li')
  const mq = window.matchMedia('(min-width: 1200px)')

  if (!items.length || !mq) return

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