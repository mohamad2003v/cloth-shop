import style from "./content.module.css";
import Slider from "../../Components/Slider/Slider.jsx";
import Divider from "../../Components/Divider/CDivider.jsx";
import Card1Wrapper from "../../Components/Card1Wrapper/Card1Wrapper.jsx";
const Content = () => {
  return (
    <div className={style.content}>
      <div className={style.sliderContainer}>
        <Slider styleContain={style.slider} />
        <Divider title="پر فروش ترین ها" />
        <Card1Wrapper />
      </div>
    </div>
  );
};
export default Content;
