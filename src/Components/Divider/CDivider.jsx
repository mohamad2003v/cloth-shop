import style from './divider.module.css'
import { Divider } from '@mantine/core'
const CDivider = ({title}) => {
  return (
    <div className={style.container}>
        <Divider my="xs" label={title} labelPosition="center" size={5} color="red" styles={{label:{fontSize: '20px',color:"#000"},root:{width:"100%"}}}  />
        <p className={style.p} >مشاهده همه</p>
    </div>
  )
}

export default CDivider
