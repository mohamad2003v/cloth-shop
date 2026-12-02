import Card1 from "../Card1/Card1";
import style from "./card1Wrapper.module.css"
const Card1Wrapper = () => {
  return (
    <div className={style.container}>
      <Card1 className={style.child} title="هودی و دورس" src="/img/IMG_1858.png" />
      <Card1 className={style.child} title="هودی و دورس" src="/img/IMG_1858.png" />
      <Card1 className={style.child} title="هودی و دورس" src="/img/IMG_1858.png" />
      <Card1 className={style.child} title="هودی و دورس" src="/img/IMG_1858.png" />
      <Card1 className={style.child} title="هودی و دورس" src="/img/IMG_1858.png" />
      <Card1 className={style.child} title="هودی و دورس" src="/img/IMG_1858.png" />
      <Card1 className={style.child} title="هودی و دورس" src="/img/IMG_1858.png" />
      <Card1 className={style.child} title="هودی و دورس" src="/img/IMG_1858.png" />
    </div>
  );
};

export default Card1Wrapper;
