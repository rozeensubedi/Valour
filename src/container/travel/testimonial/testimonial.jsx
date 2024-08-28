import React from "react"
import TestimonialStyle from "./testimonial.style"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/effect-fade"
import { EffectFade, Autoplay } from "swiper/modules"
import TestimonialItem from "./testimonial-item/testimonial-item"

function Testimonial({ testimonials }) {
  return (
    <TestimonialStyle>
      <div className="site-section site-testimonial-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Testimonials </span>
            <h2 className="site-title site-title-big">
              What’s Our Clients Saying!
            </h2>
            <div className="section-subtitle">
            Our clients rave about the exceptional experiences we provide, highlighting how we consistently exceed their expectations.

            </div>
          </header>
          <div className="testimonial-section-swiper">
            <Swiper
              spaceBetween={30}
              effect={"fade"}
              loop={true}
              autoplay={{
                delay: 6000,
                disableOnInteraction: false,
              }}
              modules={[EffectFade, Autoplay]}
            >
              {testimonials &&
                testimonials.map(
                  ({ image, content, name, designation }, index) => {
                    let sideImage = testimonials[0].image
                    if (index > 0) {
                      return (
                        <SwiperSlide key={`${name}-${index}`}>
                          <TestimonialItem
                            image={image}
                            content={content}
                            name={name}
                            designation={designation}
                            sideImage={sideImage}
                          />
                        </SwiperSlide>
                      )
                    }
                  }
                )}
            </Swiper>
          </div>
        </div>
      </div>
    </TestimonialStyle>
  )
}

export default Testimonial
