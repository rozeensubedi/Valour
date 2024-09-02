import React from "react"
import TestimonialStyle from "./testimonial.style"
import TestimonialImgOne from "../../../common/assets/images/portfolio/testimonial/testimonial-image-one.webp"
import TestimonialImgTwo from "../../../common/assets/images/portfolio/testimonial/testimonial-image-two.webp"
import TestimonialImgThree from "../../../common/assets/images/portfolio/testimonial/testimonial-image-three.webp"
import TestimonialImgFour from "../../../common/assets/images/portfolio/testimonial/testimonial-image-four.webp"
import { FaArrowLeft, FaStar, FaArrowRight } from "react-icons/fa"
import { BiSolidQuoteRight } from "react-icons/bi"
import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

function Testimonials() {
  return (
    <TestimonialStyle>
      <div className="site-section site-testimonial-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12">
              <header className="section-header">
                <span className="sub-title">Testimonial</span>
                <h2 className="site-title site-title-big">Client feedback</h2>
              </header>
            </div>
          </div>
          <div className="testimonial-section-wrapper">
            <Swiper
              // install Swiper modules
              modules={[Navigation, Pagination]}
              spaceBetween={30}
              loop={true}
              slidesPerView={1}
              navigation={{
                nextEl: ".custom-button-next",
                prevEl: ".custom-button-prev",
              }}
              pagination={{ clickable: true }}
              scrollbar={{ draggable: true }}
              onSlideChange={() => {}}
              aria-live="polite"
            >
              <SwiperSlide>
                <div className="testimonial-section-content">
                  <div className="column-row">
                    <div className="column column-5 column-sm-12 mb-sm-30">
                      <div className="testimonial-left-content">
                        <div className="testimonial-content-image">
                          <img
                            src={TestimonialImgOne}
                            alt="Testimonial image"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="column column-7 column-sm-12 mb-sm-30">
                      <div className="testimonial-right-content">
                        <div className="testimonial-top-content">
                          <ul className="rating-stars">
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                          </ul>
                          <span>
                            <BiSolidQuoteRight size={90} color="#e6e6e6" />
                          </span>
                        </div>
                        <p>
                          "Thanks to your web agency team for their professional
                          work. The website they created for my business
                          exceeded my expectations, and my clients have given
                          positive feedback about its design and
                          user-friendliness."
                        </p>
                        <div className="testimonial-bottom-content">
                          <div className="client-name-detail">
                            <h3 className="site-title site-title-small">
                              Brooklyn Simmons
                            </h3>
                            <span>UI/UX DESIGNER</span>
                          </div>
                          <span className="slider-number">01</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="testimonial-section-content">
                  <div className="column-row">
                    <div className="column column-5 column-sm-12 mb-sm-30">
                      <div className="testimonial-left-content">
                        <div className="testimonial-content-image">
                          <img
                            src={TestimonialImgTwo}
                            alt="Testimonial image"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="column column-7 column-sm-12 mb-sm-30">
                      <div className="testimonial-right-content">
                        <div className="testimonial-top-content">
                          <ul className="rating-stars">
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                          </ul>
                          <span>
                            <BiSolidQuoteRight
                              size={90}
                              color="var(--site-primary-color)"
                            />
                          </span>
                        </div>
                        <p>
                          "Thanks to your web agency team for their professional
                          work. The website they created for my business
                          exceeded my expectations, and my clients have given
                          positive feedback about its design and
                          user-friendliness."
                        </p>
                        <div className="testimonial-bottom-content">
                          <div className="client-name-detail">
                            <h3 className="site-title site-title-small">
                              Brooklyn Simmons
                            </h3>
                            <span>UI/UX DESIGNER</span>
                          </div>
                          <span className="slider-number">02</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="testimonial-section-content">
                  <div className="column-row">
                    <div className="column column-5 column-sm-12 mb-sm-30">
                      <div className="testimonial-left-content">
                        <div className="testimonial-content-image">
                          <img
                            src={TestimonialImgThree}
                            alt="Testimonial image"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="column column-7 column-sm-12 mb-sm-30">
                      <div className="testimonial-right-content">
                        <div className="testimonial-top-content">
                          <ul className="rating-stars">
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                          </ul>
                          <span>
                            <BiSolidQuoteRight size={90} color="#e6e6e6" />
                          </span>
                        </div>
                        <p>
                          "Thanks to your web agency team for their professional
                          work. The website they created for my business
                          exceeded my expectations, and my clients have given
                          positive feedback about its design and
                          user-friendliness."
                        </p>
                        <div className="testimonial-bottom-content">
                          <div className="client-name-detail">
                            <h3 className="site-title site-title-small">
                              Brooklyn Simmons
                            </h3>
                            <span>UI/UX DESIGNER</span>
                          </div>
                          <span className="slider-number">03</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="testimonial-section-content">
                  <div className="column-row">
                    <div className="column column-5 column-sm-12 mb-sm-30">
                      <div className="testimonial-left-content">
                        <div className="testimonial-content-image">
                          <img
                            src={TestimonialImgFour}
                            alt="Testimonial image"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="column column-7 column-sm-12 mb-sm-30">
                      <div className="testimonial-right-content">
                        <div className="testimonial-top-content">
                          <ul className="rating-stars">
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                            <li>
                              <FaStar size={20} color="#FFAE00" />
                            </li>
                          </ul>
                          <span>
                            <BiSolidQuoteRight size={90} color="#e6e6e6" />
                          </span>
                        </div>
                        <p>
                          "Thanks to your web agency team for their professional
                          work. The website they created for my business
                          exceeded my expectations, and my clients have given
                          positive feedback about its design and
                          user-friendliness."
                        </p>
                        <div className="testimonial-bottom-content">
                          <div className="client-name-detail">
                            <h3 className="site-title site-title-small">
                              Brooklyn Simmons
                            </h3>
                            <span>UI/UX DESIGNER</span>
                          </div>
                          <span className="slider-number">04</span>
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

export default Testimonials
