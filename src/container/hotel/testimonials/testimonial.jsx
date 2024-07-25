import React from "react"
import TestimonialStyle from "./testimonial.style"
import {Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import TestimonialImgOne from "../../../common/assets/images/hotel/testimonials/testimonial-image-one.webp"
import TestimonialImgTwo from "../../../common/assets/images/hotel/testimonials/testimonial-image-two.webp"
import TestimonialImgThree from "../../../common/assets/images/hotel/testimonials/testimonial-image-three.webp"
import TestimonialImgFour from "../../../common/assets/images/hotel/testimonials/testimonial-image-four.webp"

function Testimonials() {
  return (
    <TestimonialStyle>
      <div className="site-section site-testimonial-section">
        <div className="wrapper">
          <div className="header-wrapper text-center mb-40">
            <span className="sub-title">Testimonials</span>
            <h2 className="site-title site-title-large">What Clients Says</h2>
          </div>
          <div className="testimonial-section-content">
            <Swiper
              // install Swiper modules
              modules={[Pagination]}
              spaceBetween={30}
              loop={true}
              slidesPerView={1}
              pagination={{ clickable: true }}
              onSwiper={swiper => console.log(swiper)}
              onSlideChange={() => console.log("slide change")}
            >
              <SwiperSlide>
                <div className="testimonial-content-details">
                  <div className="column-row">
                    <div className="column column-5 column-md-6 column-sm-12">
                      <div className="testimonial-left-details">
                        <div className="testimonial-image">
                          <img
                            src={TestimonialImgOne}
                            alt="Testimonial section image"
                          />
                        </div>
                        <div className="testimonial-person-detail">
                          <h3 className="site-title site-title-medium">
                            Lula C. Davila
                          </h3>
                          <span>14 July</span>
                        </div>
                      </div>
                    </div>
                    <div className="column column-7 column-md-6 column-sm-12">
                      <div className="testimonial-right-details">
                        <p>
                          "Urna ornare conubia tincidunt cras pellentesque dui
                          dictum mattis morbi pede penatibus facilisis dignissim
                          suspendisse montes. Enim facilisis pulvinar platea."
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="testimonial-content-details">
                  <div className="column-row">
                    <div className="column column-5 column-md-6 column-sm-12">
                      <div className="testimonial-left-details">
                        <div className="testimonial-image">
                          <img
                            src={TestimonialImgTwo}
                            alt="Testimonial section image"
                          />
                        </div>
                        <div className="testimonial-person-detail">
                          <h3 className="site-title site-title-medium">
                            Robert Williams
                          </h3>
                          <span>20 July </span>
                        </div>
                      </div>
                    </div>
                    <div className="column column-7 column-md-6 column-sm-12">
                      <div className="testimonial-right-details">
                        <p>
                          "Etiam massa fusce. Orci auctor sollicitudin duis
                          sodales nam sapien varius id purus purus commodo
                          senectus curabitur duis. Mus fringilla."
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="testimonial-content-details">
                  <div className="column-row">
                    <div className="column column-5 column-md-6 column-sm-12">
                      <div className="testimonial-left-details">
                        <div className="testimonial-image">
                          <img
                            src={TestimonialImgThree}
                            alt="Testimonial section image"
                          />
                        </div>
                        <div className="testimonial-person-detail">
                          <h3 className="site-title site-title-medium">
                            Mary Callahan
                          </h3>
                          <span> 05 August</span>
                        </div>
                      </div>
                    </div>
                    <div className="column column-7 column-md-6 column-sm-12">
                      <div className="testimonial-right-details">
                        <p>
                          "Duis neque. Suscipit at non lorem taciti convallis
                          placerat dictumst sagittis dis molestie pellentesque
                          nunc interdum litora. Purus curae; volutpat."
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="testimonial-content-details">
                  <div className="column-row">
                    <div className="column column-5 column-md-6 column-sm-12">
                      <div className="testimonial-left-details">
                        <div className="testimonial-image">
                          <img
                            src={TestimonialImgFour}
                            alt="Testimonial section image"
                          />
                        </div>
                        <div className="testimonial-person-detail">
                          <h3 className="site-title site-title-medium">
                            Bobby Chapman
                          </h3>
                          <span>19 August</span>
                        </div>
                      </div>
                    </div>
                    <div className="column column-7 column-md-6 column-sm-12">
                      <div className="testimonial-right-details">
                        <p>
                          "Nullam per suscipit praesent, tincidunt id faucibus
                          auctor nisl dapibus metus erat bibendum. Ornare sit
                          vulputate vehicula accumsan volutpat litora."
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </TestimonialStyle>
  )
}

export default Testimonials
