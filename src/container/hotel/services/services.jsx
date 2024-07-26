import React from "react"
import ServicesStyle from "./services.style"
import ServiceImgOne from "../../../common/assets/images/hotel/service/service-image-one.webp"
import ServiceImgTwo from "../../../common/assets/images/hotel/service/service-image-two.webp"
import ServiceImgThree from "../../../common/assets/images/hotel/service/service-image-three.webp"
import ServiceImgFour from "../../../common/assets/images/hotel/service/service-image-four.webp"
import ServiceItemOne from "../../../common/assets/images/hotel/service/service-items/service-items-one.webp"
import ServiceItemTwo from "../../../common/assets/images/hotel/service/service-items/service-items-two.webp"
import ServiceItemThree from "../../../common/assets/images/hotel/service/service-items/service-items-three.webp"
import ServiceItemFour from "../../../common/assets/images/hotel/service/service-items/service-items-four.webp"
import ServiceItemFive from "../../../common/assets/images/hotel/service/service-items/service-items-five.webp"
import ServiceItemSix from "../../../common/assets/images/hotel/service/service-items/service-items-six.webp"
import { Navigation, Pagination, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import ServiceItem from "./service-item/service-item"
import ServiceContentItem from "./service-content-item/service-content-item"

function Services() {
  return (
    <ServicesStyle>
      <div className="site-section site-service-section">
        <div className="wrapper">
          <div className="header-wrapper text-center mb-50 mb-xs-20">
            <span className="sub-title">Our Services & Activites</span>
            <h2 className="site-title site-title-large">
              One of the World's Most Desirable Locations
            </h2>
            <p>
              A superior, 5-star resort embodying the very best of Fiji Islands
              luxury, tranquility & sophistication.
            </p>
          </div>
          <div className="service-items-list">
            <ul>
              <ServiceItem serviceImage={ServiceItemOne} text="POOL & SPAs" />
              <ServiceItem serviceImage={ServiceItemTwo} text="LAUNDRY" />
              <ServiceItem
                serviceImage={ServiceItemThree}
                text="ROOM SERVICE"
              />
              <ServiceItem serviceImage={ServiceItemFour} text="TRANSPORT" />
              <ServiceItem serviceImage={ServiceItemFive} text="PORTER" />
              <ServiceItem serviceImage={ServiceItemSix} text="DINING" />
            </ul>
          </div>
          <div className="services-section-content">
            <div className="wrapper">
              <Swiper
                modules={[Navigation, Pagination, A11y]}
                loop={true}
                nextbutton={".swiper-button-next"}
                prevbutton={".swiper-button-prev"}
                spaceBetween={50}
                grabCursor={true}
                navigation={true}
                pagination={false}
                scrollbar={{ draggable: true }}
                aria-live="polite"
                breakpoints={{
                  0: {
                    slidesPerView: 1,
                  },
                  768: {
                    slidesPerView: 2,
                  },
                  1100: {
                    slidesPerView: 3,
                  },
                }}
              >
                <SwiperSlide>
                  <ServiceContentItem
                    image={ServiceImgOne}
                    title="Gastronomic Dine"
                    content="Our restaurants use fresh, organic ingredients that are
                        locally produced and sourced. Delicious flavors and a
                        warm atmosphere are the perfect way to unwind."
                    link="http://"
                  />
                </SwiperSlide>
                <SwiperSlide>
                  <ServiceContentItem
                    image={ServiceImgTwo}
                    title="Spa & Wellness"
                    content="Set in lush jungle, our modern spa embodies the calm of
                        nature, offering extraordinary visual and auditory
                        experiences that pamper and heal."
                    link="http://"
                  />
                </SwiperSlide>
                <SwiperSlide>
                  <ServiceContentItem
                    image={ServiceImgThree}
                    title="Island Activities"
                    content=" A playground for the over-and-underwater world
                        adventurers. Surfing, diving, snorkeling, fishing,
                        sailing, nature trails & villages to explore."
                    link="http://"
                  />
                </SwiperSlide>
                <SwiperSlide>
                  <ServiceContentItem
                    image={ServiceImgFour}
                    title="Yoga Day"
                    content="Indulge in our holistic wellness experience with
                        expert-led yoga classes, serene outdoor sessions, and
                        private instruction"
                    link="http://"
                  />
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </ServicesStyle>
  )
}

export default Services
