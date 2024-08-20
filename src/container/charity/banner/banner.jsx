import React from "react"
import BannerStyle from "./banner.style"
import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import BannerSectionItem from "./banner-section-item/banner-section-item"

function Banner({ banner }) {
  return (
    <BannerStyle id="home">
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
            onSwiper={swiper => {}}
            onSlideChange={() => {}}
          >
            {banner &&
              banner.map(
                ({ subTitle, title, description, image, link }, index) => {
                  return (
                    <SwiperSlide key={`${title}-${index}`}>
                      <BannerSectionItem
                        subTitle={subTitle}
                        title={title}
                        description={description}
                        image={image}
                        link={link}
                        imageAlt={`Banner image for ${title}`}
                      />
                    </SwiperSlide>
                  )
                }
              )}
          </Swiper>
        </div>
      </div>
    </BannerStyle>
  )
}

export default Banner
