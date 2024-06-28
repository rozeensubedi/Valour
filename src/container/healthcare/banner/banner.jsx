import React from "react"
import BannerStyle from "./banner.style"
import { Navigation, Pagination, EffectFade } from "swiper/modules"

import { Swiper, SwiperSlide } from "swiper/react"
import { data } from "../../../common/data/healthcare"

// Import Swiper styles
import "swiper/css"
import "swiper/css/effect-fade"
import "swiper/css/navigation"
import "swiper/css/pagination"
import BannerItem from "../header/banner-item"

function Banner() {
  const { bannerContent } = data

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
            onSwiper={swiper => {}}
            onSlideChange={() => {}}
          >
            {bannerContent.map(
              ({ title, content, buttonText, link, image }, index) => {
                return (
                  <SwiperSlide key={`${index}-banner`}>
                    <BannerItem title={title} content={content} buttonText={buttonText} link={link} image={image}/>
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
