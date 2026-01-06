export function videoModal() {
  // Кнопка запуска видео
  const playBtn = document.querySelector('.play-btn')

  // Внешний контейнер модального окна
  const videoModal = document.querySelector('.video-modal')

  // Внутренний контейнер (чтобы клик по видео не закрывал модалку)
  const videoModalInner = document.querySelector('.video-modal__inner')

  // Кнопка закрытия модального окна
  const closeBtn = document.querySelector('.video-modal__close-btn')

  // iframe с YouTube-видео
  const video = document.querySelector('iframe')

  // Функция открытия / закрытия модального окна
  function toggleVideoModal() {
    // Лениво подгружаем видео:
    // src задаётся только при первом открытии модалки
    if (
      video.src !==
      'https://www.youtube.com/embed/qJBQIqiCHYc?enablejsapi=1&si=jrkJJgbh0YbNRWme'
    ) {
      video.src =
        'https://www.youtube.com/embed/qJBQIqiCHYc?enablejsapi=1&si=jrkJJgbh0YbNRWme'
    }

    // Переключаем видимость модального окна
    videoModal.classList.toggle('video-modal--active')

    // Блокируем / разблокируем прокрутку страницы
    document.documentElement.classList.toggle('locked')

    // Если модалка закрывается — ставим видео на паузу
    if (!videoModal.classList.contains('video-modal--active')) {
      video.contentWindow.postMessage(
        JSON.stringify({
          event: 'command',
          func: 'pauseVideo'
        }),
        '*'
      )
    }
  }

  // Открытие модалки по клику на кнопку Play
  playBtn.addEventListener('click', toggleVideoModal)

  // Закрытие модалки по клику на затемнённый фон
  videoModal.addEventListener('click', toggleVideoModal)

  // Закрытие модалки по клику на кнопку закрытия
  closeBtn.addEventListener('click', toggleVideoModal)

  // Предотвращаем закрытие модалки
  // при клике внутри контента
  videoModalInner.addEventListener('click', event =>
    event.stopPropagation()
  )
}