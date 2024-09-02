import React from "react"
import BlogStyle from "./blog.style"

import PatternImage from "../../../common/assets/images/agency/blogs/pattern-1.jpg"
import { FaArrowLeft, FaArrowRightLong } from "react-icons/fa6"

import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

import { FaArrowRight } from "react-icons/fa6"

function Blog() {
  return (
    <BlogStyle id="blog">
      <div className="site-section">
        <div className="wrapper">
          <h3 className="site-title site-title-big blog-title mb-40">
            Keep up with the latest industry trends, tips, and thought
            leadership from our team
          </h3>
          <div className="blogs-wrapper ">
            <Swiper
              // install Swiper modules
              modules={[Navigation, Pagination]}
              spaceBetween={30}
              loop={true}
              navigation={{
                nextEl: ".custom-button-next",
                prevEl: ".custom-button-prev",
              }}
              scrollbar={{ draggable: true }}
              aria-live="polite"
              breakpoints={{
                // when window width is >= 320px (mobile)
                320: {
                  slidesPerView: 1,
                },
                // when window width is >= 768px (tablet)
                768: {
                  slidesPerView: 2,
                },
                // when window width is >= 1024px (desktop)
                1024: {
                  slidesPerView: 3,
                },
              }}
            >
              <SwiperSlide>
                <div className="blog-item">
                  <img src={PatternImage} alt={`blog pattern swiper`} width={"100%"} height={"100%"}/>
                  <div className="overlay-blog-item"></div>
                  <div className="blog-item-content">
                    <span>March 12, 2020</span>
                    <p>
                      Again, customers liked to be affirmed in their decisions.
                      This phase communicates that if the customer buys your
                      products
                    </p>
                    <a className="button-transparent read-more" href="#">
                      <span>Read More</span>
                      <FaArrowRightLong />
                    </a>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="blog-item">
                  <img src={PatternImage} alt={`blog pattern swiper`} width={"100%"} height={"100%"}/>
                  <div className="overlay-blog-item"></div>
                  <div className="blog-item-content">
                    <span>March 12, 2020</span>
                    <p>
                      Again, customers liked to be affirmed in their decisions.
                      This phase communicates that if the customer buys your
                      products
                    </p>
                    <a className="button-transparent read-more" href="#">
                      <span>Read More</span>
                      <FaArrowRightLong />
                    </a>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="blog-item">
                  <img src={PatternImage} alt={`blog pattern swiper`} width={"100%"} height={"100%"}/>
                  <div className="overlay-blog-item"></div>
                  <div className="blog-item-content">
                    <span>March 12, 2020</span>
                    <p>
                      Again, customers liked to be affirmed in their decisions.
                      This phase communicates that if the customer buys your
                      products
                    </p>
                    <a className="button-transparent read-more" href="#">
                      <span>Read More</span>
                      <FaArrowRightLong />
                    </a>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="blog-item">
                  <img src={PatternImage} alt={`blog pattern swiper`} width={"100%"} height={"100%"}/>

                  <div className="overlay-blog-item"></div>
                  <div className="blog-item-content">
                    <span>March 12, 2020</span>
                    <p>
                      Again, customers liked to be affirmed in their decisions.
                      This phase communicates that if the customer buys your
                      products
                    </p>
                    <a className="button-transparent read-more" href="#">
                      <span>Read More</span>
                      <FaArrowRightLong />
                    </a>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="blog-item">
                  <img src={PatternImage} alt={`blog pattern swiper`} width={"100%"} height={"100%"}/>

                  <div className="overlay-blog-item"></div>
                  <div className="blog-item-content">
                    <span>March 12, 2020</span>
                    <p>
                      Again, customers liked to be affirmed in their decisions.
                      This phase communicates that if the customer buys your
                      products
                    </p>
                    <a className="button-transparent read-more" href="#">
                      <span>Read More</span>
                      <FaArrowRightLong />
                    </a>
                  </div>
                </div>
              </SwiperSlide>

              <div className="arrow-btn">
                <button className="button-transparent custom-button-prev" aria-label="Previous Slide">
                  <FaArrowLeft size={20} />
                </button>
                <button className="button-transparent custom-button-next"  aria-label="Next Slide">
                  <FaArrowRight size={20} />
                </button>
              </div>
            </Swiper>
          </div>
        </div>
      </div>
    </BlogStyle>
  )
}

export default Blog
