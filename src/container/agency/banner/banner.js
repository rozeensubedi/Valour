import React, { memo } from "react"
import { BannerStyle } from "./banner.style"
import { Navigation, Pagination, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

const Banner = memo(({ headerBanner }) => {
  return (
    <BannerStyle>
      <div id="home" className="site-section site-banner-section">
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
                aria-live="polite"
              >
                {headerBanner.map(
                  ({ semiTitle, title, content, image }, idx) => {
                    return (
                      <SwiperSlide key={`swiperslide${idx}`}>
                        <div className="slider-image">
                          {idx < 1 ? <img src={image} alt={`slide ${idx}`}/>: <img src={image} alt={`slide ${idx}`} loading="lazy"/>}
                        </div>
                        <div className="slider-details">
                          <div className="wrapper">
                            <div className="column-row">
                              <div className="column column-12">
                                <span className="sub-title mb-30">
                                  {semiTitle}
                                </span>
                                <h2
                                  className="site-title site-title-large mb-30"
                                  dangerouslySetInnerHTML={{ __html: title }}
                                ></h2>
                                <p
                                  dangerouslySetInnerHTML={{ __html: content }}
                                ></p>
                                <button className="banner-button">
                                  Discover more
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    )
                  }
                )}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </BannerStyle>
  )
})

export default Banner
