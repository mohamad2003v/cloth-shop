import style from "./content.module.css"
import Slider from "../../Components/Slider/Slider.jsx"
import Card from "../../Components/Card1/Card.jsx"
import Divider from "../../Components/Divider/CDivider.jsx"
const Content = () => {
  return (
    <div className={style.content}>
      <div className={style.sliderContainer}>
        <Slider styleContain={style.slider} />
        <Divider title="پر فروش ترین ها" />
        <div>
          <Card title="هودی و دورس" src="/img/IMG_1858.png" />
        </div>
      </div>
    </div>
  )
}
export default Content