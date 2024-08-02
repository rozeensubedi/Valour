import React from "react"
import { Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import BannerImgOne from "../../../common/assets/images/travel/banner/banner-image-one.webp"
import BannerImgTwo from "../../../common/assets/images/travel/banner/banner-image-two.webp"
import BannerImgThree from "../../../common/assets/images/travel/banner/banner-image-three.webp"
import BannerImgFour from "../../../common/assets/images/travel/banner/banner-image-four.webp"

// Import Swiper styles
import "swiper/css"
import "swiper/css/pagination"
import BannerStyle from "./banner.style"

function Banner() {
  return (
    <BannerStyle>
      <div className="site-section site-banner-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4 column-xs-12 mb-xs-30">
              <span className="banner-sub-title">Book With Us!</span>
              <h2 className="site-title site-title-large">
                Find Next Place To <span>Visit</span>
              </h2>
              <p>
                Discover amzaing places at exclusive deals. Eat, Shop, Visit
                interesting places around the world.
              </p>
            </div>
            <div className="column column-8 column-xs-12">
              <div className="swiper-banner-section">
                <Swiper
                  // install Swiper modules
                  modules={[Pagination]}
                  spaceBetween={20}
                  slidesPerView={1}
                  loop={true}
                  breakpoints={{
                    900: {
                      slidesPerView: 2,
                    },
                    1400: {
                      slidesPerView: 3,
                    },
                  }}
                  pagination={{ clickable: true }}
                  onSwiper={swiper => console.log(swiper)}
                  onSlideChange={() => console.log("slide change")}
                >
                  <SwiperSlide>
                    <div className="banner-section-content">
                      <div className="banner-image">
                        <img src={BannerImgOne} alt="Banner Image" />
                      </div>
                      <div className="banner-swiper-content">
                        <div className="banner-content-detail">
                          <h3 className="site-title site-title-big">Canada</h3>
                          <span>32 Activities to do</span>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="banner-section-content">
                      <div className="banner-image">
                        <img src={BannerImgTwo} alt="Banner Image" />
                      </div>
                      <div className="banner-content-detail">
                        <h3 className="site-title site-title-big">Canada</h3>
                        <span>32 Activities to do</span>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="banner-section-content">
                      <div className="banner-image">
                        <img src={BannerImgThree} alt="Banner Image" />
                      </div>
                      <div className="banner-content-detail">
                        <h3 className="site-title site-title-big">Canada</h3>
                        <span>32 Activities to do</span>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="banner-section-content">
                      <div className="banner-image">
                        <img src={BannerImgFour} alt="Banner Image" />
                      </div>
                      <div className="banner-content-detail">
                        <h3 className="site-title site-title-big">Canada</h3>
                        <span>32 Activities to do</span>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BannerStyle>
  )
}

export default Banner
