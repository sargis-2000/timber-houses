export function customSelect() {
  const selectItems = document.querySelectorAll('[data-value]')

  selectItems.forEach(item => {
    item.addEventListener('click', () => {
      const parentEl = item.parentElement.parentElement
      const currentInput = parentEl.querySelector('input[readonly]')
      const currentVal = item.dataset.value

      if (currentInput.value === currentVal) return

      currentInput.value = currentVal
    })
  })
}