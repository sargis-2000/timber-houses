export function houseCardDetailsShow() {
  const projectDetails = document.querySelector('.project-details')
  const heroDesc = document.querySelector('.hero-desc')
  const header = document.querySelector('.header')

  if (!projectDetails || !heroDesc || !header) return

  window.addEventListener('scroll', () => {
    const isActive = window.scrollY > heroDesc.offsetTop + heroDesc.offsetHeight - header.offsetHeight

    projectDetails.classList.toggle('project-details--active', isActive)
  })
}