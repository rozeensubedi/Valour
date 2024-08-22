import React from "react"
import TestimonialStyle from "./testimonial.style"
import { FaQuoteLeft } from "react-icons/fa"
import { FaStar } from "react-icons/fa6"
import TestimonialImgOne from "../../../common/assets/images/travel/testimonial/testimonial-image-one.webp"
import AuthorImgOne from "../../../common/assets/images/travel/testimonial/testimonial-image-two.webp"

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
          <header className="text-center mb-50">
            <span className="sub-title">Testimonials </span>
            <h2 className="site-title site-title-big">
              What’s Our Clients Saying!
            </h2>
            <p>
              Our clients rave about our exceptional the seamless experiences
              that exceeded their expectations.
            </p>
          </header>
          <div className="testimonial-swiper-content">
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
