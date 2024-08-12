import React from "react"
import BannerStyle from "./banner.style"
import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import BannerImgOne from "../../../common/assets/images/charity/banner/banner-image-one.webp"
import BannerImgTwo from "../../../common/assets/images/charity/banner/banner-image-two.webp"
import BannerImgThree from "../../../common/assets/images/charity/banner/banner-image-three.webp"
import BannerImgFour from "../../../common/assets/images/charity/banner/banner-image-four.webp"

// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

function Banner() {
  return (
    <BannerStyle>
      <div className="site-section site-banner-section">
        <div className="banner-swiper-wrapper">
          <Swiper
            // install Swiper modules
            modules={[Navigation, Pagination]}
            spaceBetween={0}
            slidesPerView={1}
            loop={true}
            navigation
            pagination={{ clickable: true }}
            scrollbar={{ draggable: true }}
            onSwiper={swiper => console.log(swiper)}
            onSlideChange={() => console.log("slide change")}
          >
            <SwiperSlide>
              <div className="banner-section-content">
                <div className="banner-content-image">
                  <img src={BannerImgOne} alt="Banner image" />
                </div>
                <div className="banner-content-detail">
                  <div className="wrapper">
                    <span className="sub-title">
                      Non profit Charity Fundation
                    </span>
                    <h1 className="site-title site-title-large">
                      Raise Your Hands for Educations
                    </h1>
                    <p>
                      Being an overt behavior, student hand-raising might,
                      therefore, provide relevant diagnostic information about
                      whether students
                    </p>
                    <div className="banner-content-button">
                      <a className="site-button" href="">
                        Join us now
                      </a>
                      <a className="site-button" href="">
                        Donate now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="banner-section-content">
                <div className="banner-content-image">
                  <img src={BannerImgTwo} alt="Banner image" />
                </div>
                <div className="banner-content-detail">
                  <div className="wrapper">
                    <span className="sub-title">
                      Non profit Charity Fundation
                    </span>
                    <h1 className="site-title site-title-large">
                      Hunger is stalking the globe
                    </h1>
                    <p>
                      Hundreds of thousands of children experiencing or
                      witnessing assault
                    </p>
                    <div className="banner-content-button">
                      <a className="site-button" href="">
                        Join us now
                      </a>
                      <a className="site-button" href="">
                        Donate now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="banner-section-content">
                <div className="banner-content-image">
                  <img src={BannerImgThree} alt="Banner image" />
                </div>
                <div className="banner-content-detail">
                  <div className="wrapper">
                    <span className="sub-title">
                      Non profit Charity Fundation
                    </span>
                    <h1 className="site-title site-title-large">
                      Raise Your Hands for Educations
                    </h1>
                    <p>
                      Being an overt behavior, student hand-raising might,
                      therefore, provide relevant diagnostic information about
                      whether students
                    </p>
                    <div className="banner-content-button">
                      <a className="site-button" href="">
                        Join us now
                      </a>
                      <a className="site-button" href="">
                        Donate now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="banner-section-content">
                <div className="banner-content-image">
                  <img src={BannerImgFour} alt="Banner image" />
                </div>
                <div className="banner-content-detail">
                  <div className="wrapper">
                    <span className="sub-title">
                      Non profit Charity Fundation
                    </span>
                    <h1 className="site-title site-title-large">
                      Raise Your Hands for Educations
                    </h1>
                    <p>
                      Being an overt behavior, student hand-raising might,
                      therefore, provide relevant diagnostic information about
                      whether students
                    </p>
                    <div className="banner-content-button">
                      <a className="site-button" href="">
                        Join us now
                      </a>
                      <a className="site-button" href="">
                        Donate now
                      </a>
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
