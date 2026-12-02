import style from "./content.module.css";
import Slider from "../../Components/Slider/Slider.jsx";
import Divider from "../../Components/Divider/CDivider.jsx";
import Card1Wrapper from "../../Components/Card1Wrapper/Card1Wrapper.jsx";
import Card2Wrapper from "../../Components/Card2Wrapper/Card2Wrapper.jsx";
const Content = () => {
  return (
    <div className={style.content}>
      <div className={style.sliderContainer}>
        <Slider styleContain={style.slider} />
      </div>
      <Divider title="پر فروش ترین ها" />
      <Card1Wrapper />
      <Divider title="جدید ترین ها" />
      <Card2Wrapper />
      <Divider title="محبوب ترین ها" />
      <Card2Wrapper />
      <Divider title="ارزان ترین ها" />
      <Card2Wrapper />

    </div>
  );
};
export default Content;
