export function videoModal() {
  const playBtn = document.querySelector('.play-btn')
  const videoModal = document.querySelector('.video-modal')
  const videoModalInner = document.querySelector('.video-modal__inner')
  const closeBtn = document.querySelector('.video-modal__close-btn')
  const video = document.querySelector('iframe')

  function toggleVideoModal() {
    videoModal.classList.toggle('video-modal--active')
    document.documentElement.classList.toggle('locked')

    if (!videoModal.classList.contains('video-modal--active')) {
      video.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: 'pauseVideo' }),
        '*'
      )
    }
  }

  playBtn.addEventListener('click', toggleVideoModal)
  videoModal.addEventListener('click', toggleVideoModal)
  closeBtn.addEventListener('click', toggleVideoModal)
  videoModalInner.addEventListener('click', event => event.stopPropagation())
}