import { useState } from "react"
import Cat from "./Cat"
import style from "./footer.module.css"
import { NavLink } from "@mantine/core"
const Footer = () => {
  const [door, setDoor] = useState(style.moreClose)

  const handleDoor = ()=>{
    if(door === style.moreClose){
      setDoor(style.moreOpen)
    }else {
      setDoor(style.moreClose)
    }
    console.log(door)
  }

  return (
    <div className={style.footer}>
      <div className={style.cat}>
        <div className={style.right1} >
          <h5 className={style.h5}>درباره فروشگاه الینور</h5>
          <p className={style.p}>فروشگاه الینور ابتدا در زمستان سال ۱۳۹۸ در قالب یک فروشگاه کوچک اینترنتی در اینستاگرام آغاز بکار کرد یـک سـال بعـد در خـرداد مـاه سـال ۱۳۹۹ اولـین فـروشـگاه حضـور و .وبسایت رسمی الینور با.شعار “همیشه خوشتیپ باش ” افتتاح شد</p>
          <button className={style.button}>ادامه ...</button>
          <div className={style.address}>
            <p>شماره: <b>09119529166</b></p>
            <p>ادرس فروشگاه : <b> شعبه ساری:بین طالقانی 10 و 10/1 روبروی شهابی</b></p>
          </div>
        </div>
        <div className={style.left1}>
          <Cat h={"دسته بندی"} it1={"بامبر جکت زنانه"} it2={"بافت و پلیور زنانه"} it3={"کت زنانه"} it4={"شکت زنانه"} it5={"بلوز زنانه"} />
          <Cat h={"دسته بندی"} it1={"لباس زنانه"} it2={"ست لباس زنانه"} it3={"مانتو"} it4={"شلوار زنانه"} it5={"کراپ"} />
          <Cat h={"دسترسی سریع"} it1={"قوانین و مقررات"} it2={"پشتیبانی"} it3={"ضمانت مرجوعی"} it4={"حریم خصوصی"} it5={""} />
        </div>
      </div>


      <div className={style.about}>
        <div className={style.right2}>
          <h3 className={style.h3}>درباره فروشگاه الینور</h3>
          <div id={style.more} className={door}>
            <p className={style.p}>داشتن خریدی مطمئن در هنگام خرید اینترنتی لباس زنانه از فروشگاهی که به شما این حس را القا کند در برخی مواقع ممکن است سخت و یا حتی غیر ممکن باشد .</p>
            <h3 className={style.h3}>خرید لباس زنانه :</h3>
            <p className={style.p}>فروشگاهی که هم فاکتورهای بسیار مهمی از جمله برند لباس زنانه ، جنس ، زیبایی و در نهایت از قیمت متناسب برخوردار بوده باشد و همچنین امکان مرجوعی و ضمانت کالا به شما ارائه کند علاوه بر آن محصولات شما را در کوتاه ترین زمان به دست شما برساند .فروشگاه لباس زنانه الینور در سال 1398 با هدف ارائه پوشاک زنانه باکیفیت شروع به کار کرده و توانسته است با جلب رضایت مشتریان خود چه از لحاظ قیمت و چه از لحاظ کیفیت و رعایت تمامی فاکتور های مهم راحتی خرید و ایجاد حس اطمینان لباس های متنوع در طیف های گوناگون از جمله کاپشن زنانه ، پافر زنانه ، بارانی زنانه ، مانتو زنانه ، پالتو زنانه ، کت زنانه ، هودی زنانه ، دورس زنانه ، ست لباس زنانه ، بافت و پلیور زنانه ، پیراهن زنانه ، اورال زنانه ، کراپ و کراپ تاپ زنانه ، بادی زنانه ، شومیز و وست زنانه ،سوییشرت و بامبرجکت زنانه ، لباس ورزشی زنانه ، تیشرت زنانه ، لباس خونگی ، شلوار زنانه ، کیف زنانه ، شال و روسری زنانه ، جوراب زنانه ارائه کند و خود را به یکی از بزرگترین فروشگاهای لباس زنانه در شهر گرگان تبدیل کند .</p>
            <h3 className={style.h3}>خرید لباس زنانه در گرگان و ساری :</h3>
            <p className={style.p}>فروشگاه لباس زنانه الینور با چندین شعبه حضوری در شهر های گرگان و ساری امکان خرید را برای مشتریان حضوری خود نیز فراهم کرده است تا علاوه بر خریدی اسان و مطمئن به صورت اینترنتی امکان خرید لباس زنانه در گرگان و همچنین خرید لباس زنانه در ساری را به صورت مراجعه حضوری ایجاد نموده است تا حس اعتماد بیشتری را به شما مشتریان همیشه همراه خود بدهد .</p>
          </div>
          <button onClick={handleDoor} className={style.button}>{door=== style.moreClose? "بیشتر..." : "کمتر..."}</button>
        </div>

        <div className={style.left2}>
          <div className={style.enamad}></div>
          <div className={style.enamad}></div>
        </div>
      </div>
      <div className={style.devContain}>
        <p className={style.siteName} >کلیه حقوق این وب سایت به الینور تعلق دارد</p>
        <div className={style.developer} >Copyright  <NavLink className={style.nav} label="elinorboutique.com" href="#"></NavLink> Designed By <NavLink className={style.nav} label="MAMAD" href="#"></NavLink></div>
      </div>
    </div>
  )
}

export default Footer
