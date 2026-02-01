import { menu } from "./modules/menu.js"
import { profilesProducesSlider } from "./modules/profiles-produces-slider.js"
import { projectsSlider } from "./modules/projects-slider.js"
import { tabSlider } from "./modules/tab-slider.js"
import { feedbacksSlider } from "./modules/feedbacks-slider.js"
import { videoModal } from "./modules/video-modal.js"
import { customSelect } from "./modules/custom-select.js"
import { setHeaderActive } from "./modules/set-header-active.js"
import { hideApplicationModal } from "./modules/hide-application-modal.js"
import { modal } from "./modules/modal.js"
import { projectsGeography } from "./modules/projects-geography.js"

modal()
menu()
profilesProducesSlider()
projectsSlider('.projects-slider')
tabSlider()
feedbacksSlider()
videoModal()
customSelect()
setHeaderActive()
hideApplicationModal()
projectsGeography()