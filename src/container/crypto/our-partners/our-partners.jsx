import React from "react"
import OurPartnersStyle from "./our-partners.style"
import { Swiper, SwiperSlide } from "swiper/react"
import { BiSolidLeftArrow, BiSolidRightArrow } from "react-icons/bi"
import { BiSolidLeftArrow, BiSolidRightArrow } from "react-icons/bi"

import PartnerImgOne from "../../../common/assets/images/crypto/partners/partner-image-one.webp"

// Import Swiper styles
import "swiper/css"

function OurPartners() {
  return (
    <OurPartnersStyle>
      <div className="site-section site-partner-section">
        <div className="wrapper">
          <div className="partners-wrapper">
            <Swiper
              // install Swiper modules
              loop={true}
              slidesPerView={5}
              pagination={{ clickable: true }}
              scrollbar={{ draggable: true }}
              onSwiper={swiper => {}}
              onSlideChange={() => {}}
              aria-live="polite"
              breakpoints={{
                0: {
                  slidesPerView: 2,
                },
                768: {
                  slidesPerView: 4,
                },
              }}
            >
              <SwiperSlide>
                <div className="partner-content-image">
                  <img src={PartnerImgOne} alt="Partner image" />
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </OurPartnersStyle>
  )
}

export default OurPartners
