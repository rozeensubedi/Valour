import React from "react"
import OurPartnersStyle from "./our-partners.style"
import { Navigation, Pagination, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import { BiSolidLeftArrow, BiSolidRightArrow  } from "react-icons/bi";

import PartnerOne from "../../../common/assets/images/crypto/partners/partner_01.png"

// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

function OurPartners() {
  return (
    <OurPartnersStyle>
      <div className="site-section">
        <div className="wrapper">
          <h4 className="mb-50">
            <BiSolidLeftArrow/>
            OUR TOP PARTNERS
            <BiSolidRightArrow/>

            </h4>
        </div>
        <div className="partners-wrapper">
          <Swiper
            // install Swiper modules
            loop={true}
            slidesPerView={4}
            // navigation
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
              <div className="our-partner-item">
                <img src={PartnerOne} />
                <span>Aptos</span>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="our-partner-item">
                <img src={PartnerOne} />
                <span>Aptos</span>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="our-partner-item">
                <img src={PartnerOne} />
                <span>Aptos</span>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="our-partner-item">
                <img src={PartnerOne} />
                <span>Aptos</span>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="our-partner-item">
                <img src={PartnerOne} />
                <span>Aptos</span>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="our-partner-item">
                <img src={PartnerOne} />
                <span>Aptos</span>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </OurPartnersStyle>
  )
}

export default OurPartners
