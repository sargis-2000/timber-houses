import { menu } from "./modules/menu.js"
import { houseCardSlider } from "./modules/house-card-slider.js"
import { suggestedHousesToggle } from "./modules/suggested-houses-toggle.js"
import { setHeaderActive } from "./modules/set-header-active.js"
import { houseCardDetailsShow } from "./modules/house-card-details-show.js"
import { houseCardLayout } from "./house-card-layout.js"
import { projectCalcModal } from "./modules/project-calc-modal.js"

menu()
projectCalcModal()
houseCardSlider()
suggestedHousesToggle()
setHeaderActive()
houseCardDetailsShow()
houseCardLayout()