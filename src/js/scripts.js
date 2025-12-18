document.addEventListener("DOMContentLoaded", function () {
  // === Модальное окно расчёта проекта ===
  (function () {
    var headerCalcButton = document.querySelector(".header__btn"); // Кнопка в шапке
    var heroCalcButton = document.querySelector(".home-hero__btn-wrapper"); // Кнопка в блоке hero
    var calcModal = document.querySelector(".home-hero__modal"); // Модальное окно
    var calcModalContent = document.querySelector(".home-hero__modal-inner"); // Внутренняя часть модального окна

    // Проверка наличия всех необходимых элементов
    if (!headerCalcButton || !heroCalcButton || !calcModal || !calcModalContent)
      return;

    // Функция переключения модального окна
    function toggleCalcModal() {
      calcModal.classList.toggle("active");
    }

    headerCalcButton.addEventListener("click", toggleCalcModal); // Обработчик клика по кнопке в шапке
    heroCalcButton.addEventListener("click", toggleCalcModal); // Обработчик клика по кнопке в блоке hero
    calcModal.addEventListener("click", toggleCalcModal); // Обработчик клика по модальному окну
    // Предотвращение закрытия модального окна при клике на его содержимое
    calcModalContent.addEventListener("click", function (e) {
      e.stopPropagation();
    });
  })();

  // === Меню навигации ===
  (function () {
    var burgerButton = document.querySelector(".burger-btn"); // Кнопка бургера
    var desktopMenu = document.querySelector(".menu"); // Десктопное меню
    var mobileMenu = document.querySelector(".mobile-menu"); // Мобильное меню
    var desktopMenuContent = document.querySelector(".menu__inner"); // Внутренняя часть десктопного меню
    var mobileBreakpoint = window.matchMedia("(max-width: 650px)"); // Точка перелома для мобильного меню

    // Проверка наличия всех необходимых элементов
    if (!burgerButton || !desktopMenu || !mobileMenu || !desktopMenuContent)
      return;

    // Переключение десктопного меню
    function toggleDesktopMenu() {
      desktopMenu.classList.toggle("active");
      toggleBurgerButton();
    }

    // Переключение состояния кнопки бургера
    function toggleBurgerButton() {
      burgerButton.classList.toggle("active");
    }

    // Переключение мобильного меню
    function toggleMobileMenu() {
      toggleBurgerButton();
      mobileMenu.classList.toggle("active");
      document.documentElement.classList.toggle("locked");
    }
    // Закрытие всех меню
    function closeAllMenus() {
      desktopMenu.classList.remove("active");
      mobileMenu.classList.remove("active");
      burgerButton.classList.remove("active");
      document.documentElement.classList.remove("locked");
    }
    // Обработка клика по кнопке бургера
    function handleBurgerClick() {
      if (mobileBreakpoint.matches) {
        toggleMobileMenu();
      } else {
        toggleDesktopMenu();
      }
    }
    // Обработка клика по оверлею десктопного меню
    function handleOverlayClick() {
      if (!mobileBreakpoint.matches) {
        toggleDesktopMenu();
      }
    }

    burgerButton.addEventListener("click", handleBurgerClick); // Обработчик клика по кнопке бургера
    desktopMenu.addEventListener("click", handleOverlayClick); // Обработчик клика по оверлею десктопного меню
    // Предотвращение закрытия десктопного меню при клике на его содержимое
    desktopMenuContent.addEventListener("click", function (e) {
      e.stopPropagation();
    });
    // Закрытие всех меню при изменении точки перелома
    mobileBreakpoint.addEventListener("change", closeAllMenus);
  })();
});
