import React from "react"
import ServicesStyle from "./services.style"
import SpaService from "../../../common/assets/images/hotel/spa-service.jpg"
import ServiceItem from "./service-item"
import { Navigation, Pagination, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

function Services() {
  return (
    <ServicesStyle>
      <div className="site-section service-section">
        <div className="wrapper">
          <div className="services-header">
            <h2 className="site-title site-title-big services-title">
              Our Services & Activites
            </h2>
            <p className="site-header-description">
              Pectora magni pede id qui volumen per totam nisi si qui fortem at
              vel fastus. Amet videntur novembris sociosqu e patitur disordo,
              lorem orci est mirum.
            </p>
          </div>
          <div className="services-lists column-row mb-50">
            <ServiceItem />
            <ServiceItem />
            <ServiceItem />
            <ServiceItem />
            <ServiceItem />
            <ServiceItem />
          </div>
          <div className="services-cards mb-50">
            <Swiper
              modules={[Navigation, Pagination, A11y]}
              loop={true}
              nextButton ={'.swiper-button-next'}
              prevButton ={'.swiper-button-prev'}
              spaceBetween={20}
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
                  spaceBetween: 30,
                  slidesPerView: 2,
                },
                1100: {
                  spaceBetween: 30,
                  slidesPerView: 4,
                },
              }}
            >
              <SwiperSlide>
                <div className="service-card">
                  <img src={SpaService} />
                  <div className="sale-box">
                    <span className="sale-percent site-title site-title-big">25%</span>
                    <span>Sale</span>
                  </div>
                  <div className="service-card-content">
                    <h4 className="site-title site-title-medium">Yoga Day</h4>
                    <div className="price">
                      <span>From</span>
                      <span className="site-title site-title-medium">40$</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="service-card">
                  <img src={SpaService} />
                  <div className="sale-box">
                    <span className="sale-percent site-title site-title-big">25%</span>
                    <span>Sale</span>
                  </div>
                  <div className="service-card-content">
                    <h4 className="site-title site-title-medium">Yoga Day</h4>
                    <div className="price">
                      <span>From</span>
                      <span className="site-title site-title-medium">40$</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="service-card">
                  <img src={SpaService} />
                  <div className="sale-box">
                    <span className="sale-percent site-title site-title-big">25%</span>
                    <span>Sale</span>
                  </div>
                  <div className="service-card-content">
                    <h4 className="site-title site-title-medium">Yoga Day</h4>
                    <div className="price">
                      <span>From</span>
                      <span className="site-title site-title-medium">40$</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="service-card">
                  <img src={SpaService} />
                  <div className="sale-box">
                    <span className="sale-percent site-title site-title-big">25%</span>
                    <span>Sale</span>
                  </div>
                  <div className="service-card-content">
                    <h4 className="site-title site-title-medium">Yoga Day</h4>
                    <div className="price">
                      <span>From</span>
                      <span className="site-title site-title-medium">40$</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="service-card">
                  <img src={SpaService} />
                  <div className="sale-box">
                    <span className="sale-percent site-title site-title-big">25%</span>
                    <span>Sale</span>
                  </div>
                  <div className="service-card-content">
                    <h4 className="site-title site-title-medium">Yoga Day</h4>
                    <div className="price">
                      <span>From</span>
                      <span className="site-title site-title-medium">40$</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="service-card">
                  <img src={SpaService} />
                  <div className="sale-box">
                    <span className="sale-percent site-title site-title-big">25%</span>
                    <span>Sale</span>
                  </div>
                  <div className="service-card-content">
                    <h4 className="site-title site-title-medium">Yoga Day</h4>
                    <div className="price">
                      <span>From</span>
                      <span className="site-title site-title-medium">40$</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </ServicesStyle>
  )
}

export default Services
