// Экспортируем функцию инициализации меню
export function menu() {

  // Кнопка бургера
  const menuBtn = document.querySelector('.burger-btn')

  // Десктопное меню (оверлей / контейнер)
  const menu = document.querySelector('.menu')

  // Мобильное меню
  const menuMobile = document.querySelector('.mobile-menu')

  // Внутренний блок меню (чтобы клики по нему не закрывали меню)
  const menuInner = document.querySelector('.menu__inner')

  // MediaQuery для определения мобильной версии
  const mq = window.matchMedia('(max-width: 650px)')

  // Если хотя бы один элемент не найден — выходим
  if (!menuBtn || !menu || !menuMobile || !menuInner) return


  // ───────────────
  // TOGGLE-ФУНКЦИИ
  // ───────────────

  // Блокируем скролл страницы
  function blockPageScroll() {
    document.documentElement.classList.toggle('locked')
  }

  // Переключает десктопное меню
  function toggleMenu() {
    menu.classList.toggle('active')
    toggleMenuBtn()
    blockPageScroll()
  }

  // Переключает состояние кнопки бургера
  function toggleMenuBtn() {
    menuBtn.classList.toggle('active')
  }

  // Переключает мобильное меню
  function toggleMobileMenu() {
    toggleMenuBtn()
    menuMobile.classList.toggle('active')

    // Блокируем скролл страницы
    blockPageScroll()
  }

  // Закрывает ВСЁ меню (используется при смене размера экрана)
  function closeAllMenus() {
    menu.classList.remove('active')
    menuMobile.classList.remove('active')
    menuBtn.classList.remove('active')
    document.documentElement.classList.remove('locked')
  }


  // ───────────────
  // ОБРАБОТЧИКИ СОБЫТИЙ
  // ───────────────

  // Клик по кнопке бургера
  function handleMenuClick(event) {
    if (mq.matches) {
      // Если мобильная версия — открываем мобильное меню
      toggleMobileMenu()
    } else {
      // Если десктоп — открываем обычное меню
      toggleMenu()
    }
  }

  // Клик по оверлею меню (закрывает меню на десктопе)
  function handleOverlayClick() {
    if (!mq.matches) {
      toggleMenu()
    }
  }


  // ───────────────
  // НАВЕШИВАНИЕ СОБЫТИЙ
  // ───────────────

  // Кнопка бургера
  menuBtn.addEventListener('click', handleMenuClick)

  // Клик по фону меню
  menu.addEventListener('click', handleOverlayClick)

  // Клик по содержимому меню — не закрывает меню
  menuInner.addEventListener('click', event => event.stopPropagation())

  // При изменении размера экрана
  // (например, из mobile → desktop)
  mq.addEventListener('change', closeAllMenus)
}