export function projectsGeography() {
  const mapWrapper = document.querySelector('.projects-geography__map-wrapper');
  const mapContainer = document.getElementById('russia-map');
  const popup = document.getElementById('region-popup');

  if (!mapWrapper || !mapContainer || !popup) return;

  // Элементы popup
  const popupRegion = popup.querySelector('.projects-geography__popup-region');
  const popupCurrent = popup.querySelector('.projects-geography__popup-current');
  const popupTotal = popup.querySelector('.projects-geography__popup-total');
  const popupTitle = popup.querySelector('.projects-geography__popup-title');
  const popupArea = popup.querySelector('.projects-geography__popup-area');
  const popupImage = popup.querySelector('.projects-geography__popup-image img');
  const popupPrev = popup.querySelector('.projects-geography__popup-arrow--prev');
  const popupNext = popup.querySelector('.projects-geography__popup-arrow--next');
  const popupClose = popup.querySelector('.projects-geography__popup-close');

  let currentSlide = 0;
  let currentRegion = null;

  // Определяем, планшет/мобильный или десктоп
  const isTablet = () => window.innerWidth <= 991 && window.innerWidth > 767;
  const isMobile = () => window.innerWidth <= 767;
  const isTouchDevice = () => window.innerWidth <= 991 || 'ontouchstart' in window;

  // Загрузка SVG инлайн
  fetch('images/projects-geography/russia.svg')
    .then(response => response.text())
    .then(svgText => {
      mapContainer.innerHTML = svgText;
      const svg = mapContainer.querySelector('svg');
      if (svg) {
        // Добавляем viewBox для корректного масштабирования
        const width = svg.getAttribute('width') || 1224.449;
        const height = svg.getAttribute('height') || 760.6203;
        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
        svg.removeAttribute('width');
        svg.removeAttribute('height');
        svg.style.width = '100%';
        svg.style.height = 'auto';
        svg.style.maxWidth = '100%';
        initSvgMap(svg);
        
        // На планшете и мобильном - сразу показываем дефолтный регион
        if (isTouchDevice()) {
          showPopup('RU-MOW'); // Москва по умолчанию
          popup.classList.add('active');
        }
      }
    });

  // Словарь регионов: код ISO -> название на русском
  const regionNames = {
    'RU-MOW': 'Москва',
    'RU-MOS': 'Московская область',
    'RU-SPE': 'Санкт-Петербург',
    'RU-LEN': 'Ленинградская область',
    'RU-KDA': 'Краснодарский край',
    'RU-TA': 'Татарстан (Казань)',
    'RU-SVE': 'Свердловская область (Екатеринбург)',
    'RU-NVS': 'Новосибирская область',
    'RU-ROS': 'Ростовская область',
    'RU-NIZ': 'Нижегородская область',
    'RU-TYU': 'Тюменская область',
    'RU-KYA': 'Красноярский край',
    'RU-AD': 'Адыгея',
    'RU-ALT': 'Алтайский край',
    'RU-AMU': 'Амурская область',
    'RU-ARK': 'Архангельская область',
    'RU-AST': 'Астраханская область',
    'RU-BA': 'Башкортостан',
    'RU-BEL': 'Белгородская область',
    'RU-BRY': 'Брянская область',
    'RU-BU': 'Бурятия',
    'RU-CE': 'Чечня',
    'RU-CHE': 'Челябинская область',
    'RU-CHU': 'Чукотский АО',
    'RU-CU': 'Чувашия',
    'RU-DA': 'Дагестан',
    'RU-AL': 'Алтай',
    'RU-IN': 'Ингушетия',
    'RU-IRK': 'Иркутская область',
    'RU-IVA': 'Ивановская область',
    'RU-KB': 'Кабардино-Балкария',
    'RU-KC': 'Карачаево-Черкесия',
    'RU-KEM': 'Кемеровская область',
    'RU-KLU': 'Калужская область',
    'RU-KHA': 'Хабаровский край',
    'RU-KR': 'Карелия',
    'RU-KK': 'Хакасия',
    'RU-KL': 'Калмыкия',
    'RU-KHM': 'Ханты-Мансийский АО',
    'RU-KGD': 'Калининградская область',
    'RU-KO': 'Коми',
    'RU-KAM': 'Камчатский край',
    'RU-KRS': 'Курская область',
    'RU-KOS': 'Костромская область',
    'RU-KGN': 'Курганская область',
    'RU-KIR': 'Кировская область',
    'RU-LIP': 'Липецкая область',
    'RU-ME': 'Марий Эл',
    'RU-MAG': 'Магаданская область',
    'RU-MUR': 'Мурманская область',
    'RU-MO': 'Мордовия',
    'RU-NGR': 'Новгородская область',
    'RU-NEN': 'Ненецкий АО',
    'RU-SE': 'Северная Осетия',
    'RU-ORE': 'Оренбургская область',
    'RU-ORL': 'Орловская область',
    'RU-OMS': 'Омская область',
    'RU-PER': 'Пермский край',
    'RU-PRI': 'Приморский край',
    'RU-PSK': 'Псковская область',
    'RU-PNZ': 'Пензенская область',
    'RU-RYA': 'Рязанская область',
    'RU-SAM': 'Самарская область',
    'RU-SA': 'Саха (Якутия)',
    'RU-SAK': 'Сахалинская область',
    'RU-SMO': 'Смоленская область',
    'RU-SAR': 'Саратовская область',
    'RU-STA': 'Ставропольский край',
    'RU-TAM': 'Тамбовская область',
    'RU-TOM': 'Томская область',
    'RU-TUL': 'Тульская область',
    'RU-TY': 'Тыва',
    'RU-TVE': 'Тверская область',
    'RU-UD': 'Удмуртия',
    'RU-ULY': 'Ульяновская область',
    'RU-VGG': 'Волгоградская область',
    'RU-VLA': 'Владимирская область',
    'RU-YAN': 'Ямало-Ненецкий АО',
    'RU-VLG': 'Вологодская область',
    'RU-VOR': 'Воронежская область',
    'RU-YAR': 'Ярославская область',
    'RU-YEV': 'Еврейская АО',
    'RU-ZAB': 'Забайкальский край'
  };

  // Данные о проектах по регионам
  const regionProjects = {
    'RU-MOW': {
      projects: [
        { title: 'Проект Альпина', area: '245.50', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Берген', area: '312.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Венеция', area: '180.75', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Рим', area: '410.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Флоренция', area: '295.50', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-MOS': {
      projects: [
        { title: 'Проект Комо', area: '551.93', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Милан', area: '420.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Турин', area: '380.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Неаполь', area: '290.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Верона', area: '350.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Болонья', area: '425.00', image: 'images/home-projects/img2.jpg' }
      ]
    },
    'RU-SPE': {
      projects: [
        { title: 'Проект Невский', area: '380.25', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Балтика', area: '290.50', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Петергоф', area: '520.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Царское Село', area: '650.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-LEN': {
      projects: [
        { title: 'Проект Ладога', area: '325.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Онега', area: '280.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Карелия', area: '415.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Выборг', area: '360.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Гатчина', area: '490.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-KDA': {
      projects: [
        { title: 'Проект Черноморский', area: '445.80', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Сочи', area: '520.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Анапа', area: '310.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Геленджик', area: '395.00', image: 'images/home-projects/img2.jpg' }
      ]
    },
    'RU-TA': {
      projects: [
        { title: 'Проект Казань', area: '480.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Булгар', area: '320.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Свияжск', area: '275.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Елабуга', area: '410.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Чистополь', area: '345.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-SVE': {
      projects: [
        { title: 'Проект Урал', area: '390.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Каменный пояс', area: '510.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Невьянск', area: '285.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Верхотурье', area: '360.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-NVS': {
      projects: [
        { title: 'Проект Сибирь', area: '420.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Обь', area: '355.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Академгородок', area: '490.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Бердск', area: '310.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Искитим', area: '265.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-ROS': {
      projects: [
        { title: 'Проект Дон', area: '375.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Азов', area: '290.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Таганрог', area: '340.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Новочеркасск', area: '425.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-NIZ': {
      projects: [
        { title: 'Проект Волга', area: '445.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Кремль', area: '580.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Стрелка', area: '320.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Городец', area: '275.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Балахна', area: '395.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-TYU': {
      projects: [
        { title: 'Проект Тюмень', area: '410.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Тобольск', area: '530.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Ишим', area: '285.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Ялуторовск', area: '350.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-KYA': {
      projects: [
        { title: 'Проект Енисей', area: '620.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Столбы', area: '480.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Норильск', area: '390.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Дивногорск', area: '315.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Минусинск', area: '445.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-VLG': {
      projects: [
        { title: 'Проект Вологда', area: '340.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Череповец', area: '295.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Великий Устюг', area: '420.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Кириллов', area: '380.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-YAR': {
      projects: [
        { title: 'Проект Ярославль', area: '465.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Ростов Великий', area: '395.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Углич', area: '320.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Переславль', area: '285.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Рыбинск', area: '510.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-TVE': {
      projects: [
        { title: 'Проект Тверь', area: '385.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Торжок', area: '290.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Осташков', area: '345.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Селигер', area: '470.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-KLU': {
      projects: [
        { title: 'Проект Калуга', area: '410.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Обнинск', area: '355.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Таруса', area: '280.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Боровск', area: '325.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Малоярославец', area: '395.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-TUL': {
      projects: [
        { title: 'Проект Тула', area: '440.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Ясная Поляна', area: '580.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Венёв', area: '305.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Белёв', area: '270.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-VOR': {
      projects: [
        { title: 'Проект Воронеж', area: '495.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Дивногорье', area: '360.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Рамонь', area: '420.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Борисоглебск', area: '295.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Лиски', area: '340.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-SAM': {
      projects: [
        { title: 'Проект Самара', area: '520.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Жигули', area: '430.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Тольятти', area: '365.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Сызрань', area: '290.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-PER': {
      projects: [
        { title: 'Проект Пермь', area: '455.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Кама', area: '380.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Кунгур', area: '315.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Соликамск', area: '425.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Усолье', area: '350.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-BA': {
      projects: [
        { title: 'Проект Уфа', area: '490.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Белая река', area: '395.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Стерлитамак', area: '340.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Салават', area: '285.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-CHE': {
      projects: [
        { title: 'Проект Челябинск', area: '475.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Тургояк', area: '410.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Миасс', area: '325.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Златоуст', area: '380.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Магнитогорск', area: '445.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-OMS': {
      projects: [
        { title: 'Проект Омск', area: '435.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Иртыш', area: '360.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Тара', area: '295.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Калачинск', area: '320.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-KEM': {
      projects: [
        { title: 'Проект Кемерово', area: '405.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Шерегеш', area: '550.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Новокузнецк', area: '345.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Мариинск', area: '280.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Прокопьевск', area: '390.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-IRK': {
      projects: [
        { title: 'Проект Иркутск', area: '485.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Байкал', area: '620.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Листвянка', area: '375.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Ольхон', area: '430.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-KHA': {
      projects: [
        { title: 'Проект Хабаровск', area: '510.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Амур', area: '440.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Комсомольск', area: '365.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Николаевск', area: '295.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Советская Гавань', area: '410.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-PRI': {
      projects: [
        { title: 'Проект Владивосток', area: '545.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Русский остров', area: '480.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Находка', area: '350.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Уссурийск', area: '395.00', image: 'images/home-projects/img.jpg' }
      ]
    },
    'RU-AMU': {
      projects: [
        { title: 'Проект Благовещенск', area: '470.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Зея', area: '385.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Свободный', area: '310.00', image: 'images/home-projects/img.jpg' },
        { title: 'Проект Тында', area: '425.00', image: 'images/home-projects/img2.jpg' },
        { title: 'Проект Белогорск', area: '340.00', image: 'images/home-projects/img.jpg' }
      ]
    }
  };

  // Регионы для подсветки (где есть проекты)
  const activeRegions = [
    'RU-MOW', 'RU-MOS', 'RU-SPE', 'RU-LEN', 'RU-KDA', 'RU-TA', 
    'RU-SVE', 'RU-NVS', 'RU-ROS', 'RU-NIZ', 'RU-TYU', 'RU-KYA',
    'RU-VLG', 'RU-YAR', 'RU-TVE', 'RU-KLU', 'RU-TUL', 'RU-VOR',
    'RU-SAM', 'RU-PER', 'RU-BA', 'RU-CHE', 'RU-OMS', 'RU-KEM',
    'RU-IRK', 'RU-KHA', 'RU-PRI', 'RU-AMU'
  ];

  // Функции для popup
  function showPopup(regionId) {
    const name = regionNames[regionId] || regionId;
    const data = regionProjects[regionId] || {
      projects: [
        { title: 'Проект Стандарт', area: '200.00', image: 'images/home-projects/img-1.png' }
      ]
    };

    currentRegion = regionId;
    currentSlide = 0;

    popupRegion.textContent = name;
    updateSlider(data.projects);
    popup.classList.add('active');
  }

  function hidePopup() {
    popup.classList.remove('active');
    currentRegion = null;
  }

  function updateSlider(projects) {
    const total = projects.length;
    const project = projects[currentSlide];

    popupCurrent.textContent = currentSlide + 1;
    popupTotal.textContent = total;
    popupTitle.textContent = project.title;
    popupArea.innerHTML = `Площадь: <strong>${project.area} м2</strong>`;
    popupImage.src = project.image;
  }

  function nextSlide() {
    const data = regionProjects[currentRegion] || { projects: [{}] };
    currentSlide = (currentSlide + 1) % data.projects.length;
    updateSlider(data.projects);
  }

  function prevSlide() {
    const data = regionProjects[currentRegion] || { projects: [{}] };
    currentSlide = (currentSlide - 1 + data.projects.length) % data.projects.length;
    updateSlider(data.projects);
  }

  // События popup
  if (popupNext) popupNext.addEventListener('click', nextSlide);
  if (popupPrev) popupPrev.addEventListener('click', prevSlide);
  
  // Кнопка закрытия popup (только для планшета, не для мобильного)
  if (popupClose) {
    popupClose.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!isMobile()) {
        hidePopup();
      }
    });
  }

  // Закрытие popup при уходе мыши с карты (только на десктопе)
  mapWrapper.addEventListener('mouseleave', () => {
    if (!isTouchDevice()) {
      hidePopup();
    }
  });

  // Не закрывать popup при наведении на него (только на десктопе)
  popup.addEventListener('mouseenter', () => {
    if (!isTouchDevice()) {
      popup.classList.add('active');
    }
  });

  // Закрытие по клику вне popup (только для планшета, не для мобильного)
  document.addEventListener('click', (e) => {
    if (isTouchDevice() && !isMobile() && popup.classList.contains('active')) {
      if (!popup.contains(e.target) && !e.target.closest('.has-projects')) {
        hidePopup();
      }
    }
  });

  // Инициализация SVG (теперь принимает svg элемент)
  function initSvgMap(svg) {
    // Находим все регионы (path с id начинающимся на RU-)
    const regions = svg.querySelectorAll('path[id^="RU-"]');

    // Стили для регионов
    const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
    style.textContent = `
      path[id^="RU-"] {
        fill: #d4dde5;
        stroke: #ffffff;
        stroke-width: 0.5;
        transition: fill 0.3s ease;
        cursor: default;
      }
      path[id^="RU-"].has-projects {
        fill: #c9a227;
        cursor: pointer;
      }
      path[id^="RU-"].has-projects:hover {
        fill: #b8922a;
      }
    `;
    svg.appendChild(style);

    // Подсветить регионы с проектами
    regions.forEach(region => {
      const regionId = region.getAttribute('id');
      
      if (activeRegions.includes(regionId)) {
        region.classList.add('has-projects');

        // На десктопе - hover для показа popup
        region.addEventListener('mouseenter', (e) => {
          if (!isTouchDevice()) {
            showPopup(regionId);
            positionPopup(region);
          }
        });

        // На планшете/мобильном - клик для показа popup
        region.addEventListener('click', (e) => {
          if (isTouchDevice()) {
            e.preventDefault();
            e.stopPropagation();
            showPopup(regionId);
            // На мобильном popup фиксированный внизу, позиция не нужна
            if (window.innerWidth > 767) {
              positionPopup(region);
            }
          }
        });
      }
    });
  }

  // Позиционирование popup над регионом
  function positionPopup(region) {
    const wrapperRect = mapWrapper.getBoundingClientRect();
    
    // Теперь SVG инлайн - координаты работают правильно
    const regionRect = region.getBoundingClientRect();
    
    // Центр региона относительно wrapper
    const regionCenterX = regionRect.left + regionRect.width / 2 - wrapperRect.left;
    const regionTop = regionRect.top - wrapperRect.top;
    
    const popupWidth = popup.offsetWidth || 375;
    const popupHeight = popup.offsetHeight || 450;
    const arrowHeight = 12;
    
    // Popup центрируется по X, располагается над верхней частью региона
    let x = regionCenterX - popupWidth / 2;
    let y = regionTop - popupHeight - arrowHeight;

    // Ограничения по краям
    if (x < 10) x = 10;
    if (x + popupWidth > wrapperRect.width - 10) {
      x = wrapperRect.width - popupWidth - 10;
    }
    if (y < 10) y = 10;

    popup.style.left = `${x}px`;
    popup.style.top = `${y}px`;
  }
}
