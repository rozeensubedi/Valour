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

function Testimonial() {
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
              <SwiperSlide>
                <div className="testimonial-content-detail">
                  <div className="column-row">
                    <div className="column column-5 column-sm-12 mb-sm-20">
                      <div className="testimonial-left-content">
                        <div className="testimonial-content-image">
                          <img src={TestimonialImgOne} alt="" />
                        </div>
                      </div>
                    </div>
                    <div className="column column-7 column-sm-12">
                      <div className="testimonial-right-content">
                        <div className="quote-icon">
                          <FaQuoteLeft />
                        </div>
                        <p>
                          "Booking with this travel agency was a game changer
                          their meticulous planning and personalized approach
                          made our trip not just a vacation but a collection of
                          unforgettable moments. From seamless logistics to
                          hidden gems, they turned our travel dreams into a
                          reality, earning our trust and loyalty."
                        </p>
                        <div className="star-icon">
                          <ul>
                            <li>
                              <FaStar size={25} />
                            </li>
                            <li>
                              <FaStar size={25} />
                            </li>
                            <li>
                              <FaStar size={25} />
                            </li>
                            <li>
                              <FaStar size={25} />
                            </li>
                            <li>
                              <FaStar size={25} />
                            </li>
                          </ul>
                        </div>
                        <div className="testimonial-author">
                          <div className="testimonial-author-image">
                            <img src={AuthorImgOne} alt="" />
                          </div>
                          <div className="testimonial-author-detail">
                            <h3 className="site-title site-title-medium">
                              TASHA STEWART
                            </h3>
                            <span>Web Developer at Valour</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="testimonial-content-detail">
                  <div className="column-row">
                    <div className="column column-5 column-sm-12">
                      <div className="testimonial-left-content">
                        <div className="testimonial-content-image">
                          <img src={TestimonialImgOne} alt="" />
                        </div>
                      </div>
                    </div>
                    <div className="column column-7 column-sm-12">
                      <div className="testimonial-right-content">
                        <div className="quote-icon">
                          <FaQuoteLeft />
                        </div>
                        <p>
                          "Booking with this travel agency was a game changer
                          their meticulous planning and personalized approach
                          made our trip not just a vacation but a collection of
                          unforgettable moments. From seamless logistics to
                          hidden gems, they turned our travel dreams into a
                          reality, earning our trust and loyalty."
                        </p>
                        <div className="star-icon">
                          <ul>
                            <li>
                              <FaStar size={25} />
                            </li>
                            <li>
                              <FaStar size={25} />
                            </li>
                            <li>
                              <FaStar size={25} />
                            </li>
                            <li>
                              <FaStar size={25} />
                            </li>
                            <li>
                              <FaStar size={25} />
                            </li>
                          </ul>
                        </div>
                        <div className="testimonial-author">
                          <div className="testimonial-author-image">
                            <img src={AuthorImgOne} alt="" />
                          </div>
                          <div className="testimonial-author-detail">
                            <h3 className="site-title site-title-medium">
                              TASHA STEWART
                            </h3>
                            <span>Web Developer at Valour</span>
                          </div>
                        </div>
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

export default Testimonial
