export function setHeaderActive() {
  const header = document.querySelector('.header')
  const menu = document.querySelector('.menu')

  if (!header || !menu) return

  window.addEventListener('scroll', () => {
    header.classList.toggle('header--active', window.scrollY > 0)
    menu.classList.toggle('has-fixed', window.scrollY > 0)
  })
}