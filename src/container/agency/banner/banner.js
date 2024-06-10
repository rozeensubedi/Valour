import React, { memo } from 'react'
import { BannerStyle } from "./banner.style"
import { Navigation, Pagination, A11y } from "swiper/modules"
import SliderImage from "../../../common/assets/images/agency/slider/slider-image-one.jpg"
import SliderImageTwo from "../../../common/assets/images/agency/slider/slider-image-two.jpg"
import SliderImageThree from "../../../common/assets/images/agency/slider/slider-image-three.jpg"
import { Swiper, SwiperSlide } from "swiper/react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

const Banner = memo(() => {
  return (
    <BannerStyle>
      <div className="site-section site-banner-section">
        <div className="wrapper-fluid">
          <div className="column-row">
            <div className="column column-12">
              <Swiper
                // install Swiper modules
                modules={[Navigation, Pagination, A11y]}
                spaceBetween={0}
                loop={true}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                scrollbar={{ draggable: true }}
                onSwiper={swiper => {}}
                onSlideChange={() => {}}
              >
                <SwiperSlide>
                  <div className="slider-image">
                    <img src={SliderImageTwo} alt="Slider Image"></img>
                  </div>
                  <div className="slider-details">
                    <div className="wrapper">
                      <div className="column-row">
                        <div className="column column-12">
                          <span className="sub-title mb-30">
                            Solutions for your businesses
                          </span>
                          <h2 className="site-title site-title-large mb-30">
                            IT Solutions <br></br>
                            <span>& </span>Technology
                          </h2>
                          <p>
                            There are many of passages of lorem Ipsum, but the
                            majori have<br></br> suffered alteration in some
                            form.
                          </p>
                          <button className="banner-button">
                            Discover more
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="slider-image">
                    <img src={SliderImageThree} alt="Slider Image"></img>
                  </div>
                  <div className="slider-details">
                    <div className="wrapper">
                      <div className="column-row">
                        <div className="column column-12">
                          <span className="sub-title mb-30">
                            Solutions for your businesses
                          </span>
                          <h2 className="site-title site-title-large mb-30">
                            IT Solutions <br></br>
                            <span>& </span>Technology
                          </h2>
                          <p>
                            There are many of passages of lorem Ipsum, but the
                            majori have<br></br> suffered alteration in some
                            form.
                          </p>
                          <button className="banner-button">
                            Discover more
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="slider-image">
                    <img src={SliderImage} alt="Slider Image"></img>
                  </div>
                  <div className="slider-details">
                    <div className="wrapper">
                      <div className="column-row">
                        <div className="column column-12">
                          <span className="sub-title mb-30">
                            Solutions for your businesses
                          </span>
                          <h2 className="site-title site-title-large mb-30">
                            IT Solutions <br></br>
                            <span>& </span>Technology
                          </h2>
                          <p>
                            There are many of passages of lorem Ipsum, but the
                            majori have<br></br> suffered alteration in some
                            form.
                          </p>
                          <button className="banner-button">
                            Discover more
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </BannerStyle>
  )
})

export default Banner