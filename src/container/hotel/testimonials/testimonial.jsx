import React from "react"
import TestimonialStyle from "./testimonial.style"
import { Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import TestimonialItem from "./testimonial-item/testimonial-item"

function Testimonials({ testimonials }) {
  return (
    <TestimonialStyle id='testimonials'>
      <div className="site-section site-testimonial-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Testimonials</span>
            <h2 className="site-title site-title-big">What Clients Says</h2>
          </header>
          <div className="testimonial-section-content">
            <Swiper
              // install Swiper modules
              modules={[Pagination]}
              spaceBetween={30}
              loop={true}
              slidesPerView={1}
              aria-live="polite"
              pagination={{ clickable: true }}
              onSwiper={swiper => {}}
              onSlideChange={() => {}}
            >
              {testimonials.length > 0 &&
                testimonials.map(({ name, image, date, content }, index) => {
                  return (
                    <SwiperSlide key={`${name}-${index}`}>
                      <TestimonialItem
                        image={image}
                        date={date}
                        name={name}
                        content={content}
                      />
                    </SwiperSlide>
                  )
                })}
            </Swiper>
          </div>
        </div>
      </div>
    </TestimonialStyle>
  )
}

export default Testimonials
