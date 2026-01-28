import { menu } from "./modules/menu.js"
import { profilesProducesSlider } from "./modules/profiles-produces-slider.js"
import { timberProjects } from "./modules/timber-projects.js"
import { projectsSlider } from "./modules/projects-slider.js"
import { setHeaderActive } from "./modules/set-header-active.js"
import { projectCalcModal } from "./modules/project-calc-modal.js"

menu()
profilesProducesSlider()
timberProjects()
projectsSlider('.production-gallery__slider')
setHeaderActive()
projectCalcModal()