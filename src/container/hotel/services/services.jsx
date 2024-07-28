import React from "react"
import ServicesStyle from "./services.style"
import { Navigation, Pagination, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import ServiceItem from "./service-item/service-item"
import ServiceContentItem from "./service-content-item/service-content-item"

function Services({ services, activities }) {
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
              {activities &&
                activities.map(({ image, text }, index) => {
                  return (
                    <ServiceItem
                      key={`activity-${index}`}
                      serviceImage={image}
                      text={text}
                    />
                  )
                })}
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
                aria-label="Service Content Carousel"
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
                {services &&
                  services.map(({ image, title, content, link }, index) => {
                    return (
                      <SwiperSlide>
                        <ServiceContentItem
                          key={`${title}-${index}`}
                          image={image}
                          title={title}
                          content={content}
                          link={link}
                        />
                      </SwiperSlide>
                    )
                  })}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </ServicesStyle>
  )
}

export default Services
