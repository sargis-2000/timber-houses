export function projectCalcModal() {
  const btn = document.querySelector('.header__btn')
  const btn2 = document.querySelector('.home-hero__btn-wrapper')
  const modal = document.querySelector('.home-hero__modal')
  const modalInner = document.querySelector('.home-hero__modal-inner')

  if (!btn || !btn2 || !modal || !modalInner) return

  function modalToggle() {
    modal.classList.toggle('active')
  }

  btn.addEventListener('click', modalToggle)
  btn2.addEventListener('click', modalToggle)
  modal.addEventListener('click', modalToggle)
  modalInner.addEventListener('click', event => event.stopPropagation())
}