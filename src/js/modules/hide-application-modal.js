export function hideApplicationModal() {
  const applicationModal = document.querySelector('.application-sent')

  if (!applicationModal) return

  applicationModal.addEventListener('click', () => {
    applicationModal.classList.add('application-sent--hidden')
  })
}