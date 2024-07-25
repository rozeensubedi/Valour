import React, { memo } from "react"
import { BannerStyle } from "./banner.style"
import { Navigation, Pagination, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import BannerItem from "./banner-item/banner-item"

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
                        <BannerItem
                          idx={idx}
                          image={image}
                          semiTitle={semiTitle}
                          title={title}
                          content={content}
                        />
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
