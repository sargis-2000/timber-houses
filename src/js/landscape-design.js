import { menu } from "./modules/menu.js"
import { projectCalcModal } from "./modules/project-calc-modal.js"
import { setHeaderActive } from "./modules/set-header-active.js"
import { projectsSlider } from "./modules/projects-slider.js"
import { landscapeComplexDescShow } from "./modules/landscape-complex-desc-show.js"
import { landscapingDescShow } from "./modules/landscaping-desc-show.js"

menu()
setHeaderActive()
projectCalcModal()
projectsSlider('.projects-slider')
landscapeComplexDescShow()
landscapingDescShow()