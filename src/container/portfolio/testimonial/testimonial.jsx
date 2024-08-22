import React from "react"
import TestimonialStyle from "./testimonial.style"
import TestimonialOne from "../../../common/assets/images/portfolio/testimonial-1.jpg"
import { FaArrowLeft, FaStar, FaArrowRight } from "react-icons/fa"
import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

function Testimonials() {
  return (
    <TestimonialStyle>
      <div className="site-section">
        <div className="wrapper">
          <div className="semi-title">What Clients Say</div>
          <h3 className="site-title site-title-big mb-30">Testimonial</h3>
          <div className="testimonials-wrapper">
            <Swiper
              // install Swiper modules
              modules={[Navigation, Pagination]}
              spaceBetween={20}
              loop={true}
              slidesPerView={1}
              speed={1800}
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
                <div className="testimonial-item">
                  <div className="column-row">
                    <div className="column-4">
                      <div className="testimonial-profile">
                        <img
                          className="testimonial-image mb-30"
                          src={TestimonialOne}
                          loading="lazy"
                        />
                        <span className="company-name">Company Name</span>
                        <h4 className="site-title site-title-medium testimonial-name">
                          Jone Duone Joe
                        </h4>
                        <p className="designation">Operating Officer</p>
                      </div>
                    </div>
                    <div className="column column-8">
                      <div className="testimonial-content-info">
                        <div className="testimonial-content">
                          <div className="testimonial-content-header">
                            <div className="column-row">
                              <div className="column column-10">
                                <h5 className="site-title site-title-medium">
                                  Web App Development
                                </h5>
                                <p className="time">
                                  Upwork - Mar 4, 2016 - Aug 30, 2021
                                </p>
                              </div>
                              <div className="column column-2 rating">
                                <FaStar color="#FFAB1A" size={13} />
                                <FaStar color="#FFAB1A" size={13} />
                                <FaStar color="#FFAB1A" size={13} />
                                <FaStar color="#FFAB1A" size={13} />
                                <FaStar color="#FFAB1A" size={13} />
                              </div>
                            </div>
                          </div>
                          <div className="testimonial-content-review">
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Ratione natus blanditiis laboriosam rerum esse
                            dolores, eum nesciunt! Nobis at accusantium aut iure
                            corporis alias incidunt quos sapiente totam.
                            Dolorum, quibusdam?
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="testimonial-item">
                  <div className="column-row">
                    <div className="column-4">
                      <div className="testimonial-profile">
                        <img
                          className="testimonial-image mb-30"
                          src={TestimonialOne}
                          loading="lazy"
                        />
                        <span className="company-name">Company Name</span>
                        <h4 className="site-title site-title-medium testimonial-name">
                          Jone Duone Joe
                        </h4>
                        <p className="designation">Operating Officer</p>
                      </div>
                    </div>
                    <div className="column column-8">
                      <div className="testimonial-content-info">
                        <div className="testimonial-content">
                          <div className="testimonial-content-header">
                            <div className="column-row">
                              <div className="column column-10">
                                <h5 className="site-title site-title-medium">
                                  Web App Development
                                </h5>
                                <p className="time">
                                  Upwork - Mar 4, 2016 - Aug 30, 2021
                                </p>
                              </div>
                              <div className="column column-2 rating">
                                <FaStar color="#FFAB1A" size={13} />
                                <FaStar color="#FFAB1A" size={13} />
                                <FaStar color="#FFAB1A" size={13} />
                                <FaStar color="#FFAB1A" size={13} />
                                <FaStar color="#FFAB1A" size={13} />
                              </div>
                            </div>
                          </div>
                          <div className="testimonial-content-review">
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Ratione natus blanditiis laboriosam rerum esse
                            dolores, eum nesciunt! Nobis at accusantium aut iure
                            corporis alias incidunt quos sapiente totam.
                            Dolorum, quibusdam?
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="testimonial-item">
                  <div className="column-row">
                    <div className="column-4">
                      <div className="testimonial-profile">
                        <img
                          className="testimonial-image mb-30"
                          src={TestimonialOne}
                          loading="lazy"
                        />
                        <span className="company-name">Company Name</span>
                        <h4 className="site-title site-title-medium testimonial-name">
                          Jone Duone Joe
                        </h4>
                        <p className="designation">Operating Officer</p>
                      </div>
                    </div>
                    <div className="column column-8">
                      <div className="testimonial-content-info">
                        <div className="testimonial-content">
                          <div className="testimonial-content-header">
                            <div className="column-row">
                              <div className="column column-10">
                                <h5 className="site-title site-title-medium">
                                  Web App Development
                                </h5>
                                <p className="time">
                                  Upwork - Mar 4, 2016 - Aug 30, 2021
                                </p>
                              </div>
                              <div className="column column-2 rating">
                                <FaStar color="#FFAB1A" size={13} />
                                <FaStar color="#FFAB1A" size={13} />
                                <FaStar color="#FFAB1A" size={13} />
                                <FaStar color="#FFAB1A" size={13} />
                                <FaStar color="#FFAB1A" size={13} />
                              </div>
                            </div>
                          </div>
                          <div className="testimonial-content-review">
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Ratione natus blanditiis laboriosam rerum esse
                            dolores, eum nesciunt! Nobis at accusantium aut iure
                            corporis alias incidunt quos sapiente totam.
                            Dolorum, quibusdam?
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <div className="arrow-btn">
                <button className="button-transparent custom-button-prev custom-button">
                  <FaArrowLeft size={20} />
                </button>
                <button className="button-transparent custom-button-next custom-button">
                  <FaArrowRight size={20} />
                </button>
              </div>
            </Swiper>
          </div>
        </div>
      </div>
    </TestimonialStyle>
  )
}

export default Testimonials
