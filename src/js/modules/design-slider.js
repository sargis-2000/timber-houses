export function designSlider() {
  const tabBtns = [...document.querySelectorAll('.design__btns-btn')]
  const swiper = new Swiper('.design__slider', {
    direction: 'vertical',
    on: {
      init({realIndex}) {
        toggleTabBtn(realIndex)
      },

      slideChange({realIndex}) {
        const activeBtn = tabBtns.find(btn => btn.classList.contains('design__btns-btn--active'))

        if (activeBtn) {
          activeBtn.classList.remove('design__btns-btn--active')
        }

        toggleTabBtn(realIndex)
      }
    },

    breakpoints: {
      320: {
        direction: 'horizontal',
      },

      768: {
        direction: 'vertical',
      }
    }
  })

  function toggleTabBtn(index) {
    tabBtns[index].classList.toggle('design__btns-btn--active')
  }

  tabBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      swiper.slideTo(index)
    })
  })
}