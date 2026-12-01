import { Image } from "@mantine/core"
import style from "./card.module.css"
const Card1 = ({src , title}) => {
  return (
    <div className={style.contain}>
        <Image className={style.image} radius="lg" h="85%" w="100%" src={src} fit='fill' />
        <h3 className={style.h3} >{title}</h3>
    </div>
  )
}

export default Card1
