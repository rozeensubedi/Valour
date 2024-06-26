import React from "react"
import BannerStyle from "./banner.style"
import BannerImgOne from "../../../common/assets/images/healthcare/banner/banner-img-one.jpg"
import BannerImgTwo from "../../../common/assets/images/healthcare/banner/banner-img-two.jpg"
import BannerImgThree from "../../../common/assets/images/healthcare/banner/banner-img-three.jpg"
import { Navigation, Pagination, EffectFade } from "swiper/modules"

import { Swiper, SwiperSlide } from "swiper/react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/effect-fade"
import "swiper/css/navigation"
import "swiper/css/pagination"

function Banner() {
  return (
    <BannerStyle>
      <div className="site-section site-banner-section">
        <div className="wrapper">
          <Swiper
            // install Swiper modules
            modules={[Navigation, Pagination, EffectFade]}
            spaceBetween={0}
            slidesPerView={1}
            navigation
            effect={"fade"}
            pagination={{ clickable: true }}
            scrollbar={{ draggable: true }}
            onSwiper={swiper => console.log(swiper)}
            onSlideChange={() => console.log("slide change")}
          >
            <SwiperSlide>
              <div className="slider-content">
                <div className="column-row">
                  <div className="column column-6">
                    <div className="banner-left-content">
                      <h2 className="site-title site-title-big">
                        Protect Your Health And Take Care Your Health
                      </h2>
                      <p>
                        Contrary to popular belief, Lorem Ipsum is not simply
                        random text It has roots in a piece of classical.
                      </p>
                      <button>Get Appointment</button>
                    </div>
                  </div>
                  <div className="column column-6">
                    <div className="banner-right-content">
                      <img src={BannerImgOne} alt="Banner Section Image"></img>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slider-content">
                <div className="column-row">
                  <div className="column column-6">
                    <div className="banner-left-content">
                      <h2 className="site-title site-title-big">
                        Essential Steps for Safeguarding Your Health{" "}
                      </h2>
                      <p>
                        Contrary to popular belief, Lorem Ipsum is not simply
                        random text It has roots in a piece of classical.
                      </p>
                      <button>Get Appointment</button>
                    </div>
                  </div>
                  <div className="column column-6">
                    <div className="banner-right-content">
                      <img src={BannerImgTwo} alt="Banner Section Image"></img>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slider-content">
                <div className="column-row">
                  <div className="column column-6">
                    <div className="banner-left-content">
                      <h2 className="site-title site-title-big">
                        Healthcare Habits: How to Care for Your Well-being
                      </h2>
                      <p>
                        Contrary to popular belief, Lorem Ipsum is not simply
                        random text It has roots in a piece of classical.
                      </p>
                      <button>Get Appointment</button>
                    </div>
                  </div>
                  <div className="column column-6">
                    <div className="banner-right-content">
                      <img
                        src={BannerImgThree}
                        alt="Banner Section Image"
                      ></img>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </BannerStyle>
  )
}

export default Banner
