import React from "react"
import TestimonialStyle from "./testimonial.style"
import { Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import { FaStar } from "react-icons/fa"
import AuthorImgOne from "../../../common/assets/images/charity/testimonial/author-image-one.webp"
import TestimonialImg from "../../../common/assets/images/charity/testimonial/testimonial-image.webp"

function Testimonial() {
  return (
    <TestimonialStyle>
      <div className="site-section site-testimonial-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-30">
                <div className="testimonial-section-image">
                    <img src={TestimonialImg} alt="" />
                </div>
            </div>
            <div className="column column-6 column-sm-12">
              <span className="sub-title">Testimonial</span>
              <h2 className="site-title site-title-big">
                What Our People’s Say About Risehands
              </h2>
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
                >
                  <SwiperSlide>
                    <div className="testimonial-content-detail">
                      <div className="testimonial-rate mb-10">
                        <ul>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                        </ul>
                      </div>
                      <h3 className="site-title site-title-medium">
                        She is easy communicating with me and sent me many pics
                        and videos during the stay!!
                      </h3>
                      <p>
                        On the other hand denounce righteous indignation and
                        dislike men who beguile and demoralize charms pleasure
                        the moment blinded desire cannot foresee pain and
                        trouble that are bound to ensue.
                      </p>
                      <div className="testimonial-author-content">
                        <div className="testimonial-author-image">
                          <img src={AuthorImgOne} alt="" />
                        </div>
                        <div className="testimonial-author-detail">
                          <h4 className="site-title site-title-small">
                            Somalia D. Silva
                          </h4>
                          <p>Business Manager</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="testimonial-content-detail">
                      <div className="testimonial-rate mb-10">
                        <ul>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                        </ul>
                      </div>
                      <h3 className="site-title site-title-medium">
                        She is easy communicating with me and sent me many pics
                        and videos during the stay!!
                      </h3>
                      <p>
                        On the other hand denounce righteous indignation and
                        dislike men who beguile and demoralize charms pleasure
                        the moment blinded desire cannot foresee pain and
                        trouble that are bound to ensue.
                      </p>
                      <div className="testimonial-author-content">
                        <div className="testimonial-author-image">
                          <img src={AuthorImgOne} alt="" />
                        </div>
                        <div className="testimonial-author-detail">
                          <h4 className="site-title site-title-small">
                            Somalia D. Silva
                          </h4>
                          <p>Business Manager</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="testimonial-content-detail">
                      <div className="testimonial-rate mb-10">
                        <ul>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                        </ul>
                      </div>
                      <h3 className="site-title site-title-medium">
                        She is easy communicating with me and sent me many pics
                        and videos during the stay!!
                      </h3>
                      <p>
                        On the other hand denounce righteous indignation and
                        dislike men who beguile and demoralize charms pleasure
                        the moment blinded desire cannot foresee pain and
                        trouble that are bound to ensue.
                      </p>
                      <div className="testimonial-author-content">
                        <div className="testimonial-author-image">
                          <img src={AuthorImgOne} alt="" />
                        </div>
                        <div className="testimonial-author-detail">
                          <h4 className="site-title site-title-small">
                            Somalia D. Silva
                          </h4>
                          <p>Business Manager</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="testimonial-content-detail">
                      <div className="testimonial-rate mb-10">
                        <ul>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                          <li>
                            <FaStar
                              size={20}
                              color="var(--site-primary-color)"
                            />
                          </li>
                        </ul>
                      </div>
                      <h3 className="site-title site-title-medium">
                        She is easy communicating with me and sent me many pics
                        and videos during the stay!!
                      </h3>
                      <p>
                        On the other hand denounce righteous indignation and
                        dislike men who beguile and demoralize charms pleasure
                        the moment blinded desire cannot foresee pain and
                        trouble that are bound to ensue.
                      </p>
                      <div className="testimonial-author-content">
                        <div className="testimonial-author-image">
                          <img src={AuthorImgOne} alt="" />
                        </div>
                        <div className="testimonial-author-detail">
                          <h4 className="site-title site-title-small">
                            Somalia D. Silva
                          </h4>
                          <p>Business Manager</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                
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
