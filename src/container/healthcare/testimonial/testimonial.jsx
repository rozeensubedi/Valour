import React from "react"
import TestimonialItem from "./testimonial-item/testimonial-item"

import { Navigation, Pagination, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { data } from "../../../common/data/healthcare"
import TestimonialStyleWrapper from "./testimonial.style"

function Testimonials() {
  const { testimonials } = data
  return (
    <TestimonialStyleWrapper>
      <div className="site-section site-testimonial-section">
        <div className="wrapper">
          <header className="text-center mb-50">
            <span className="sub-title">Testimonials</span>
            <h2 className="site-title site-title-big">
              What Our Customers Says?
            </h2>
          </header>
          <div className="testimonial-section-content">
            <Swiper
              modules={[Navigation, Pagination, A11y]}
              spaceBetween={30}
              loop={true}
              slidesPerView={1}
              breakpoints={{
                768: {
                  slidesPerView: 2,
                  
                },
              }}
              navigation={false}
              pagination={false}
              scrollbar={{ draggable: true }}
              onSwiper={swiper => {}}
              onSlideChange={() => {}}
            >
              {testimonials.map(
                (
                  { stars, content, image, name, imageQuote, designation, animationAttribute ="" },
                  index
                ) => {
                  return (
                    <SwiperSlide key={`testimonial-slider-${index}`}>
                      <TestimonialItem
                      key={`testimonial-map-${index}`}
                        stars={stars}
                        animationAttribute={animationAttribute}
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
      </div>
    </TestimonialStyleWrapper>
  )
}

export default Testimonials
