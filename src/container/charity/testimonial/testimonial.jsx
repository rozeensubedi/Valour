import React from "react"
import TestimonialStyle from "./testimonial.style"
import { Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import TestimonialImg from "../../../common/assets/images/charity/testimonial/testimonial-image.webp"
import TestimonialItem from "./testimonial-item/testimonial-item"

function Testimonial({ testimonials }) {
  return (
    <TestimonialStyle>
      <div className="site-section site-testimonial-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-30">
              <div className="testimonial-section-image">
                <img
                  src={TestimonialImg}
                  alt="Testimonial section image"
                  loading="lazy"
                />{" "}
                {/* Added alt text */}
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <header className="section-header">
                <span className="sub-title">Testimonial</span>
                <h2 className="site-title site-title-big">
                Changing Lives Together, Stories of Impact and Hope
                </h2>
              </header>
              <div className="testimonial-section-swiper">
                <Swiper
                  // install Swiper modules
                  modules={[Pagination]}
                  loop={true}
                  spaceBetween={0}
                  slidesPerView={1}
                  pagination={{ clickable: true }}
                  onSwiper={swiper => console.log(swiper)}
                  onSlideChange={() => console.log("slide change")}
                  aria-label="Testimonials carousel"
                >
                  {testimonials &&
                    testimonials.map(
                      (
                        { title, description, authorImage, name, designation },
                        index
                      ) => {
                        return (
                          <SwiperSlide key={`${title}-${index}`}>
                            <TestimonialItem
                              title={title}
                              description={description}
                              authorImage={authorImage}
                              name={name}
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
        </div>
      </div>
    </TestimonialStyle>
  )
}

export default Testimonial
