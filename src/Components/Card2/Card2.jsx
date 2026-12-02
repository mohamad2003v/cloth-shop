import { Image } from "@mantine/core"
import style from "./Card2.module.css"
import { getPriceOff } from "../../utils/getPriceOff"
import { Favorite } from "../../icons/icon";
const Card2 = ({src , title , stock , off , price}) => {
    // const finalPrice = getPriceOff(price,off);

  return (
    <div className={style.container}>
        <span className={style.off} >{off.toLocaleString("fa-IR")}%</span>
        <span className={style.fav} ><Favorite /> </span>
        <div className={style.img}>
            <Image radius="sm" h="85%" w="100%" src={src} fit='fill' />
        </div>

        <div className={style.des}>
            <h4 className={style.title} >{title}</h4>
            <div className={style.stock} > {stock} موجودی در انبار</div>
            <div className={style.priceWithOff} >{`(${off.toLocaleString("fa-IR")}%)`}<del style={{color:"red"}} >{price.toLocaleString("fa-IR")}</del></div>
            <div className={style.currentPrice} >{getPriceOff(price , off).toLocaleString("fa-IR")}تومان</div>
        </div>
    </div>
  )
}

export default Card2