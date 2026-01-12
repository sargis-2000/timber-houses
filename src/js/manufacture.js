import { menu } from "./modules/menu.js"
import { setHeaderActive } from "./modules/set-header-active.js"
import { projectCalcModal } from "./modules/project-calc-modal.js"
import { videoModal } from "./modules/video-modal.js"
import { timberProjects } from "./modules/timber-projects.js"
import { projectsSlider } from "./modules/projects-slider.js"

menu()
setHeaderActive()
projectCalcModal()
videoModal()
timberProjects()
projectsSlider('.projects-slider')