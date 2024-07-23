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

function Services() {
  return (
    <ServicesStyle>
      <div className="site-section site-service-section">
        <div className="wrapper">
          <div className="header-wrapper text-center mb-50">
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
              <li>
                <span>
                  <img src={ServiceItemOne} alt="" />
                </span>
                <span className="service-items-title">POOL & SPA</span>
              </li>
              <li>
                <span>
                  <img src={ServiceItemTwo} alt="" />
                </span>
                <span className="service-items-title">LAUNDRY</span>
              </li>
              <li>
                <span>
                  <img src={ServiceItemThree} alt="" />
                </span>
                <span className="service-items-title">ROOM SERVICE</span>
              </li>
              <li>
                <span>
                  <img src={ServiceItemFour} alt="" />
                </span>
                <span className="service-items-title">TRANSPORT</span>
              </li>
              <li>
                <span>
                  <img src={ServiceItemFive} alt="" />
                </span>
                <span className="service-items-title">PORTER</span>
              </li>
              <li>
                <span>
                  <img src={ServiceItemSix} alt="" />
                </span>
                <span className="service-items-title">DINING</span>
              </li>
            </ul>
          </div>
          <div className="services-section-content">
            <div className="wrapper">
              <Swiper
                modules={[Navigation, Pagination, A11y]}
                loop={true}
                nextButton={".swiper-button-next"}
                prevButton={".swiper-button-prev"}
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
                  <div className="service-content-details">
                    <div className="service-content-image mb-30">
                      <img src={ServiceImgOne} alt="Service image" />
                    </div>
                    <div className="service-content-info text-center">
                      <h3 className="site-title site-title-medium">
                        Gastronomic Dine
                      </h3>
                      <p>
                        Our restaurants use fresh, organic ingredients that are
                        locally produced and sourced. Delicious flavors and a
                        warm atmosphere are the perfect way to unwind.
                      </p>
                      <a
                        className="border-button"
                        href="http://"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Discover More
                      </a>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="service-content-details">
                    <div className="service-content-image mb-30">
                      <img src={ServiceImgTwo} alt="Service image" />
                    </div>
                    <div className="service-content-info text-center">
                      <h3 className="site-title site-title-medium">
                        Spa & Wellness
                      </h3>
                      <p>
                        Set in lush jungle, our modern spa embodies the calm of
                        nature, offering extraordinary visual and auditory
                        experiences that pamper and heal.
                      </p>
                      <a
                        className="border-button"
                        href="http://"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Discover More
                      </a>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="service-content-details">
                    <div className="service-content-image mb-30">
                      <img src={ServiceImgThree} alt="Service image" />
                    </div>
                    <div className="service-content-info text-center">
                      <h3 className="site-title site-title-medium">
                        Island Activities
                      </h3>
                      <p>
                        A playground for the over-and-underwater world
                        adventurers. Surfing, diving, snorkeling, fishing,
                        sailing, nature trails & villages to explore.
                      </p>
                      <a
                        className="border-button"
                        href="http://"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Discover More
                      </a>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="service-content-details">
                    <div className="service-content-image mb-30">
                      <img src={ServiceImgFour} alt="Service image" />
                    </div>
                    <div className="service-content-info text-center">
                      <h3 className="site-title site-title-medium">Yoga Day</h3>
                      <p>
                        Indulge in our holistic wellness experience with
                        expert-led yoga classes, serene outdoor sessions, and
                        private instruction
                      </p>
                      <a
                        className="border-button"
                        href="http://"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Discover More
                      </a>
                    </div>
                  </div>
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
