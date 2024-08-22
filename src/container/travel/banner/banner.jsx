import React from "react"
import { Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/pagination"
import BannerStyle from "./banner.style"

function Banner({ bannerItems }) {
  return (
    <BannerStyle aria-label="banner">
      <div className="site-section section-spacing-medium site-banner-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4 column-xs-12 mb-xs-30">
              <header>
                <span className="banner-sub-title">Book With Us!</span>
                <h2 className="site-title site-title-large">
                  Find Next Place To <span>Visit</span>
                </h2>
                <div className="section-subtitle">
                  Discover amzaing places at exclusive deals. Eat, Shop, Visit
                  interesting places around the world.
                </div>
              </header>
              <p></p>
            </div>
            <div className="column column-8 column-xs-12">
              <div className="banner-section-swiper">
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
                  onSwiper={swiper => {}}
                  onSlideChange={() => {}}
                >
                  {bannerItems &&
                    bannerItems.map(({ image, activities, country }, index) => {
                      return (
                        <SwiperSlide key={`${country}-${index}`}>
                          <div className="banner-section-content">
                            <div className="banner-content-image">
                              {index > 1 ? (
                                <img
                                  src={image}
                                  alt={country}
                                  loading="lazy"
                                  height={"100%"}
                                  width={"100%"}
                                />
                              ) : (
                                <img
                                  src={image}
                                  alt={country}
                                  height={"100%"}
                                  width={"100%"}
                                />
                              )}
                            </div>
                            <div className="banner-content-detail">
                              <h3 className="site-title site-title-big">
                                {country}
                              </h3>
                              <span>{activities} Activities to do</span>
                            </div>
                          </div>
                        </SwiperSlide>
                      )
                    })}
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
