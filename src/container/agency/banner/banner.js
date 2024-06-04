import React from 'react'
import { BannerStyle } from "./banner.style"
import { Navigation, Pagination, A11y } from "swiper/modules"
import SliderImage from "../../../common/assets/images/slider-image-one.jpg"
import { Swiper, SwiperSlide } from "swiper/react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

function Banner() {
  return (
    <BannerStyle>
      <div className="site-section site-banner-section">
        <div className="wrapper-fluid">
          <div className="column-row">
            <div className="column column-12">
              <Swiper
                // install Swiper modules
                modules={[Navigation, Pagination, A11y]}
                spaceBetween={50}
                loop={true}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                scrollbar={{ draggable: true }}
                onSwiper={swiper => console.log(swiper)}
                onSlideChange={() => console.log("slide change")}
              >
                <SwiperSlide>
                  <div className="slider-image">
                    <img src={SliderImage} alt="Slider Image"></img>
                  </div>
                  <div className="slider-details">
                    <div className="wrapper">
                      <div className="column-row">
                        <div className="column column-12">
                          <span className="">
                            Solutions for your businesses
                          </span>
                          <h2 className="site-title site-title-large">
                            IT Solutions & Technology
                          </h2>
                          <p>
                            There are many of passages of lorem Ipsum, but the
                            majori have suffered alteration in some form.
                          </p>
                          <button>Discover more</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>Slide 2</SwiperSlide>
                <SwiperSlide>Slide 3</SwiperSlide>
                <SwiperSlide>Slide 4</SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </BannerStyle>
  )
}

export default Banner