export function menu() {
  const menuBtn = document.querySelector('.burger-btn')
  const menu = document.querySelector('.menu')
  const menuMobile = document.querySelector('.mobile-menu')
  const menuInner = document.querySelector('.menu__inner')
  const mq = window.matchMedia('(max-width: 650px)')

  if (!menuBtn || !menu || !menuMobile || !menuInner) return

  function toggleMenu() {
    menu.classList.toggle('active')
    toggleMenuBtn()
  }

  function toggleMenuBtn() {
    menuBtn.classList.toggle('active')
  }

  function toggleMobileMenu() {
    toggleMenuBtn()
    menuMobile.classList.toggle('active')
    document.documentElement.classList.toggle('locked')
  }

  function closeAllMenus() {
    menu.classList.remove('active')
    menuMobile.classList.remove('active')
    menuBtn.classList.remove('active')
    document.documentElement.classList.remove('locked')
  }

  function handleMenuClick(event) {
    if (mq.matches) {
      toggleMobileMenu()
    } else {
      toggleMenu()
    }
  }

  function handleOverlayClick() {
    if (!mq.matches) {
      toggleMenu()
    }
  }

  menuBtn.addEventListener('click', handleMenuClick)
  menu.addEventListener('click', handleOverlayClick)
  menuInner.addEventListener('click', event => event.stopPropagation())

  mq.addEventListener('change', closeAllMenus)
}