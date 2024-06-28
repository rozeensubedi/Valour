import React from "react"
import TestimonialStyleWrapper from "./testimonial.style"
import TestimonialItem from "./testimonial-item"

import { Navigation, Pagination, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { data } from "../../../common/data/healthcare"

function Testimonials() {
  const { testimonials } = data
  return (
    <TestimonialStyleWrapper>
      <div className="wrapper">
        <span>Testimonials</span>
        <h3>What Our Customers Says?</h3>
        <div className="testimonial-list">
          <Swiper
            modules={[Navigation, Pagination, A11y]}
            spaceBetween={30}
            loop={true}
            slidesPerView={2}
            navigation={false}
            pagination={false}
            scrollbar={{ draggable: true }}
            onSwiper={swiper => {}}
            onSlideChange={() => {}}
          >
            {testimonials.map(
              (
                { stars, content, image, name, imageQuote, designation },
                index
              ) => {
                return (
                  <SwiperSlide key={`testimonial-slider-${index}`}>
                    <TestimonialItem
                      stars={stars}
                      content={content}
                      image={image}
                      name={name}
                      imageQuote={imageQuote}
                      designation={designation}
                    />
                  </SwiperSlide>
                )
              }
            )}
          </Swiper>
        </div>
      </div>
    </TestimonialStyleWrapper>
  )
}

export default Testimonials
