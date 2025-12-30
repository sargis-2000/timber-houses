export function houseCardLayout() {
  // Инициализация Fancybox для галереи домов
  // Элементы с data-fancybox="houses" будут объединены в одну галерею
  Fancybox.bind('[data-fancybox="houses"]', {
    Image: {
      // Включаем возможность увеличения изображения
      zoom: true,

      // Масштабируем изображение так,
      // чтобы оно помещалось целиком в окно Fancybox
      fit: 'scale-down'
    }
  })
}