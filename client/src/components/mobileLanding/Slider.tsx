import '../../styles/Slider.scss';
import sliderImages from './SliderImages';


import React from 'react'
// Import Swiper React components

import { Swiper, SwiperSlide } from 'swiper/react';

import { Autoplay } from 'swiper/modules';

// Styles must use direct files imports
import 'swiper/css'; // core Swiper




function Slider() {

  return (
    <>
      <Swiper
        modules={[Autoplay]}
        spaceBetween={25}
        slidesPerView={3}
        loop={true}
        autoplay={{ delay: 1500, disableOnInteraction: false }}



      >
        {
          sliderImages.map((item, index) => {
            return (
              <SwiperSlide key={index} className="mySwiperSlide" >
                <div className="center mySliderImageHolder">
                  <a href={item.link}>
                    <img src={item.image} alt={item.name} loading="lazy" decoding="async" className="responsive-img" />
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
