import style from "./content.module.css"
import Slider from "../../Components/Slider/Slider.jsx"
const Content = () => {
  return (
    <div className={style.content}>
      <div className={style.sliderContainer}>
        <Slider styleContain={style.slider} />
      </div>
    </div>
  )
}

export default Content