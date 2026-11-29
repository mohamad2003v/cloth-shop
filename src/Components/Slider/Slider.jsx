import { Carousel } from '@mantine/carousel';
import { Image } from '@mantine/core';
import AutoPlay from "embla-carousel-autoplay"
import { useMemo } from 'react';

function Slider({styleContain}) {
  const noPictureSrc = "/img/no-image.jpg";
  const images = [
     "https://api.elinorboutique.com/storage/775a1a5a-0b66-4d10-a650-96ae5e492f7a/Elegant-Persian-Black-Friday-Banner.webp",
     "https://api.elinorboutique.com/storage/627b1c5a-92b9-42d9-8426-f34e7664b1dc/banner-general.webp"
  ];
  const sliderImage = images.length > 0 ? images : [noPictureSrc];
  const autoPlay = useMemo(()=>AutoPlay({delay:5000}),[]);


  return (
    <Carousel styles={{indicator:{height:"0.5rem"}}} className={styleContain} withIndicators height="100%" controlsOffset="10%" controlSize={60} emblaOptions={{loop:true}} plugins={[autoPlay]} onMouseEnter={autoPlay.stop} onMouseLeave={() => autoPlay.play()} >
      {
        sliderImage.map(
          (src,index)=> (
            <Carousel.Slide key={index}>
              <Image radius="lg" h="100%" w="100%" src={src} fit='contain' />
            </Carousel.Slide>
          )
        )
      }
      
    </Carousel>
  );
}

export default Slider