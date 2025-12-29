function isBtnVisible(btn, container) {
  const btnRect = btn.getBoundingClientRect()
  const containerRect = container.getBoundingClientRect()

  return (
    btnRect.left >= containerRect.left &&
    btnRect.right <= containerRect.right
  )
}

export function scrollTabIntoView(btn, container) {
  if (!isBtnVisible(btn, container)) {
    btn.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest'
    })
  }
}
