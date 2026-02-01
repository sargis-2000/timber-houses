import { scrollTabIntoView } from "../utils/scrollTabIntoView.js"

export function contactsMap() {
  // Contacts Map with Yandex Maps
  const mapContainer = document.getElementById('map')
  const tabContainer = document.querySelector('.contacts-map__tabs')
  const mapTabs = document.querySelectorAll('.contacts-map__tab')
  const mq = window.matchMedia('(max-width: 1199px)')

  if (!mapContainer || !tabContainer || !mapTabs) return

  // Ждём загрузки Yandex Maps API
  ymaps.ready(initMap)

  function initMap() {
    // Локации с координатами
    const locations = {
      office: {
        lat: 55.5318,
        lng: 37.3847,
        zoom: 15,
        title: 'Офис'
      },
      showroom: {
        lat: 54.9558,
        lng: 37.3075,
        zoom: 15,
        title: 'Выставочный дом'
      },
      production: {
        lat: 58.7104,
        lng: 50.1824,
        zoom: 13,
        title: 'Производство'
      }
    }

    // Инициализация карты
    const map = new ymaps.Map('map', {
      center: [locations.office.lat, locations.office.lng],
      zoom: locations.office.zoom,
      controls: ['zoomControl']
    })

    // Отключаем скролл колёсиком
    map.behaviors.disable('scrollZoom')

    // SVG иконка маркера - белый круг с "ВДТ"
    const createMarkerLayout = (isActive) => {
      const bgColor = isActive ? '#ffffff' : 'rgba(201, 162, 39, 0.6)'
      const textColor = isActive ? '#202020' : '#ffffff'
      
      return ymaps.templateLayoutFactory.createClass(`
        <div class="custom-marker ${isActive ? 'active' : 'inactive'}">
          <div class="marker-circle" style="background: ${bgColor};">
            <svg width="41" height="12" viewBox="0 0 41 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M40.8898 3.18938C39.3002 3.13875 37.7561 3.10838 36.2576 3.09825V11.0261H32.4608V3.09825C30.9521 3.10838 29.4131 3.13875 27.8438 3.18938V0H40.8898V3.18938Z" fill="${textColor}"/>
              <path d="M26.3108 8.32276H27.5582V11.3299H23.334H16.5604H12.9609V8.32276H13.7203C14.1557 8.24176 14.4898 8.06458 14.7227 7.7912C14.9556 7.51782 15.1277 7.08245 15.2391 6.48507C15.3302 5.98895 15.3758 4.86001 15.3758 3.09825L15.3606 0L26.3108 0.0151873V8.32276ZM18.7778 7.6697C18.717 7.9532 18.6613 8.17089 18.6107 8.32276H22.4683V2.97675H19.0663L19.0511 3.85763C19.0511 4.62713 19.0309 5.30551 18.9904 5.89276C18.96 6.46988 18.8891 7.0622 18.7778 7.6697Z" fill="${textColor}"/>
              <path d="M8.89989 5.54345C11.2084 5.54345 12.3626 6.27751 12.3626 7.74564C12.3626 8.43414 12.2057 9.02139 11.8918 9.50739C11.578 9.98327 11.016 10.3579 10.206 10.6313C9.39601 10.8945 8.27214 11.0261 6.83439 11.0261H0C0.0810001 9.06189 0.1215 7.2242 0.1215 5.51307C0.1215 3.80194 0.0810001 1.96425 0 0H3.56907V0.0151873H6.80401C8.05951 0.0151873 9.0467 0.1215 9.76558 0.334125C10.4946 0.536625 11.0059 0.835313 11.2995 1.23019C11.6033 1.62506 11.7551 2.12625 11.7551 2.73375C11.7551 3.35138 11.5375 3.90319 11.1021 4.38919C10.6768 4.86507 9.94277 5.24982 8.89989 5.54345ZM3.56907 2.77932V4.19176H6.48507C7.11282 4.19176 7.5482 4.13607 7.7912 4.02469C8.04433 3.91332 8.17089 3.71082 8.17089 3.41719C8.17089 3.18432 8.03926 3.02232 7.77601 2.93119C7.52289 2.82994 7.09257 2.77932 6.48507 2.77932H3.56907ZM6.48507 8.24683C7.01157 8.24683 7.41151 8.22657 7.68489 8.18608C7.96839 8.13545 8.17089 8.05445 8.29239 7.94307C8.41389 7.82157 8.47464 7.65957 8.47464 7.45707C8.47464 7.19382 8.32783 7.00651 8.0342 6.89514C7.7507 6.77363 7.23432 6.71289 6.48507 6.71289H3.56907V8.24683H6.48507Z" fill="${textColor}"/>
            </svg>
          </div>
        </div>
      `)
    }

    // Создание маркеров для всех локаций
    const markers = {}
    let activeKey = 'office'

    Object.keys(locations).forEach((key, index) => {
      const loc = locations[key]
      const isActive = index === 0

      const placemark = new ymaps.Placemark(
        [loc.lat, loc.lng],
        {
          hintContent: loc.title,
          balloonContent: loc.title
        },
        {
          iconLayout: createMarkerLayout(isActive),
          iconShape: {
            type: 'Circle',
            coordinates: [29, 29],
            radius: 29
          }
        }
      )

      markers[key] = placemark
      map.geoObjects.add(placemark)
    })

    // Функция обновления состояния маркеров
    function updateMarkers(newActiveKey) {
      Object.keys(markers).forEach(key => {
        const isActive = key === newActiveKey
        markers[key].options.set('iconLayout', createMarkerLayout(isActive))
      })
      activeKey = newActiveKey
    }

    // Обработка кликов по табам
    mapTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        const tabId = tab.dataset.tab
        const location = locations[tabId]

        if (location) {
          // Убираем активный класс со всех табов
          mapTabs.forEach(t => t.classList.remove('is-active'))
          // Добавляем активный класс на текущий таб
          tab.classList.add('is-active')

          // Обновляем состояние маркеров
          updateMarkers(tabId)

          // Плавное перемещение карты к новой локации
          map.setCenter([location.lat, location.lng], location.zoom, {
            duration: 500
          })

          if (mq.matches) {
            scrollTabIntoView(mapTabs[index], tabContainer)
          }
        }
      })
    })
  }
}