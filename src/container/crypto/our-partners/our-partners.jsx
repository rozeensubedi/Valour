import React from "react"
import OurPartnersStyle from "./our-partners.style"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import PartnerImgOne from "../../../common/assets/images/crypto/partners/partner-image-one.webp"
import PartnerImgTwo from "../../../common/assets/images/crypto/partners/partner-image-two.webp"
import PartnerImgThree from "../../../common/assets/images/crypto/partners/partner-image-three.webp"
import PartnerImgFour from "../../../common/assets/images/crypto/partners/partner-image-four.webp"
import PartnerImgFive from "../../../common/assets/images/crypto/partners/partner-image-five.webp"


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
              slidesPerView={2}
              autoplay={{
                delay: 6000,
                disableOnInteraction: false,
              }}
              onSwiper={swiper => {}}
              onSlideChange={() => {}}
              modules={[Autoplay]}
              breakpoints={{
                767: {
                  slidesPerView: 3,
                },
                991: {
                  slidesPerView: 4,
                },
                1200: {
                  slidesPerView: 5,
                },
              }}
            >
              <SwiperSlide>
                <div className="partner-content-image">
                  <img src={PartnerImgOne} alt="Partner image" loading="lazy" />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="partner-content-image">
                  <img src={PartnerImgTwo} alt="Partner" loading="lazy" />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="partner-content-image">
                  <img src={PartnerImgThree} alt="Partner" loading="lazy" />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="partner-content-image">
                  <img src={PartnerImgFour} alt="Partner" loading="lazy" />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="partner-content-image">
                  <img src={PartnerImgFive} alt="Partner" loading="lazy" />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="partner-content-image">
                  <img src={PartnerImgThree} alt="Partner" loading="lazy" />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="partner-content-image">
                  <img src={PartnerImgTwo} alt="Partner" loading="lazy" />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="partner-content-image">
                  <img src={PartnerImgFour} alt="Partner" loading="lazy" />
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
