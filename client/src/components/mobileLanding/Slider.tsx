import '../../styles/Slider.scss';
import sliderImages from './SliderImages';


import React, { useState } from 'react'
// Import Swiper React components

import { Swiper, SwiperSlide } from 'swiper/react';

import { EffectCoverflow, Controller, Navigation, Pagination, Scrollbar, Autoplay } from 'swiper/modules';

// Styles must use direct files imports
import 'swiper/css'; // core Swiper
import 'swiper/css/navigation'; // Navigation module
import 'swiper/css/pagination'; // Pagination module




function Slider() {

  const [controlledSwiper, setControlledSwiper] = useState<any>()
  return (
    <>
      <Swiper
        modules={[EffectCoverflow, Controller, Navigation, Pagination, Scrollbar, Autoplay]}
        controller={{ control: controlledSwiper }}
        spaceBetween={25}
        slidesPerView={3}
        loop={true}
        autoplay={{ delay: 1500, disableOnInteraction: false }}


        onSwiper={setControlledSwiper}

      >
        {
          sliderImages.map((item, index) => {
            return (
              <SwiperSlide key={index} className="mySwiperSlide" >
                <div className="center mySliderImageHolder">
                  <a href={item.link}>
                    <img src={item.image} alt="Slider" className="responsive-img" />
                  </a>
                </div>
              </SwiperSlide>
            )
          })

        }


      </Swiper>
    </>
  )
}

export default Slider
