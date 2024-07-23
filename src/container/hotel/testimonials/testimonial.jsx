import React from "react"
import TestimonialStyle from "./testimonial.style"
import { Navigation, Pagination, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import TestimonialImage1 from "../../../common/assets/images/hotel/testimonials/testimonial-1.jpg"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

function Testimonials() {
  return (
    <TestimonialStyle>
      <div className="wrapper">
        <span>Testimonials</span>
        <h2>What Clients Says</h2>
        <div className="swiper-wrapper">
          <Swiper
            // install Swiper modules
            modules={[Navigation, Pagination, A11y]}
            spaceBetween={20}
            loop={true}
            slidesPerView={1}
            navigation
            show
            pagination={{ clickable: true }}
            scrollbar={{ draggable: true }}
            onSwiper={swiper => {}}
            onSlideChange={() => {}}
            aria-live="polite"
          >
            <SwiperSlide>
              <div className="swiper-item column-row">
                <div className="column column-3 image-wrapper column-row">
                  <img
                    className="column-6"
                    src={TestimonialImage1}
                    alt="Testimonial Portrait"
                  />
                  <h4 className="column-6">
                    Roberto <small> 23 July</small>
                  </h4>
                </div>
                <div className="column column-8">
                  "This is one the best hotel I've ever stayed in. The
                  experience was surreal."
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="swiper-item column-row">
                <div className="column column-3 image-wrapper column-row">
                  <img
                    className="column-6"
                    src={TestimonialImage1}
                    alt="Testimonial Portrait"
                  />
                  <h4 className="column-6 site-title site-tile-small">
                    Roberto <small> 23 July</small>
                  </h4>
                </div>
                <div className="column column-8 testimonial-content">
                  "This is one the best hotel I've ever stayed in. The
                  experience was surreal."
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="swiper-item column-row">
                <div className="column column-3 image-wrapper column-row">
                  <img
                    className="column-6"
                    src={TestimonialImage1}
                    alt="Testimonial Portrait"
                  />
                  <h4 className="column-6">
                    Roberto <small> 23 July</small>
                  </h4>
                </div>
                <div className="testimonial-content column column-8">
                  "This is one the best hotel I've ever stayed in. The
                  experience was surreal."
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </TestimonialStyle>
  )
}

export default Testimonials
