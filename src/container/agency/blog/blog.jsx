import React from "react"
import BlogStyle from "./blog.style"

import BlogImageOne from "../../../common/assets/images/agency/blogs/blog-image-one.webp"
import BlogImageTwo from "../../../common/assets/images/agency/blogs/blog-image-two.webp"
import BlogImageThree from "../../../common/assets/images/agency/blogs/blog-image-three.webp"
import BlogImageFour from "../../../common/assets/images/agency/blogs/blog-image-four.webp"
import BlogImageFive from "../../../common/assets/images/agency/blogs/blog-image-five.webp"
import BlogImageSix from "../../../common/assets/images/agency/blogs/blog-image-six.webp"
import { FaArrowLeft, FaArrowRightLong } from "react-icons/fa6"

import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

import { FaArrowRight } from "react-icons/fa6"
import { Link } from "gatsby"

function Blog() {
  return (
    <BlogStyle id="blog">
      <div className="site-section">
        <div className="wrapper">
          <header>
            <h2 className="site-title site-title-big">
              Keep up with the latest industry trends, tips, and thought
              leadership from our team
            </h2>
          </header>
          <div className="blogs-section-swiper">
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
                <div className="blog-section-content">
                  <div className="blog-content-image">
                    <img
                      src={BlogImageOne}
                      alt={`blog pattern swiper`}
                      width={"100%"}
                      height={"100%"}
                    />
                  </div>
                  <div className="blog-content-detail">
                    <span>March 12, 2020</span>
                    <h3 className="site-title site-title-small">
                      Again, customers liked to be affirmed in their decisions.
                      This phase communicates that if the customer buys your
                      products
                    </h3>
                    <Link to="/" className="button button-transparent">
                       Read More
                      <FaArrowRightLong />
                    </Link>
                    <a className="button button-transparent" href="#"></a>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="blog-section-content">
                  <div className="blog-content-image">
                    <img
                      src={BlogImageTwo}
                      alt={`blog pattern swiper`}
                      width={"100%"}
                      height={"100%"}
                    />
                  </div>
                  <div className="blog-content-detail">
                    <span>March 12, 2020</span>
                    <h3 className="site-title site-title-small">
                      Again, customers liked to be affirmed in their decisions.
                      This phase communicates that if the customer buys your
                      products
                    </h3>
                    <Link to="/" className="button button-transparent">
                       Read More
                      <FaArrowRightLong />
                    </Link>
                    <a className="button button-transparent" href="#"></a>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="blog-section-content">
                  <div className="blog-content-image">
                    <img
                      src={BlogImageThree}
                      alt={`blog pattern swiper`}
                      width={"100%"}
                      height={"100%"}
                    />
                  </div>
                  <div className="blog-content-detail">
                    <span>March 12, 2020</span>
                    <h3 className="site-title site-title-small">
                      Again, customers liked to be affirmed in their decisions.
                      This phase communicates that if the customer buys your
                      products
                    </h3>
                    <Link to="/" className="button button-transparent">
                       Read More
                      <FaArrowRightLong />
                    </Link>
                    <a className="button button-transparent" href="#"></a>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="blog-section-content">
                  <div className="blog-content-image">
                    <img
                      src={BlogImageFour}
                      alt={`blog pattern swiper`}
                      width={"100%"}
                      height={"100%"}
                    />
                  </div>
                  <div className="blog-content-detail">
                    <span>March 12, 2020</span>
                    <h3 className="site-title site-title-small">
                      Again, customers liked to be affirmed in their decisions.
                      This phase communicates that if the customer buys your
                      products
                    </h3>
                    <Link to="/" className="button button-transparent">
                       Read More
                      <FaArrowRightLong />
                    </Link>
                    <a className="button button-transparent" href="#"></a>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="blog-section-content">
                  <div className="blog-content-image">
                    <img
                      src={BlogImageFive}
                      alt={`blog pattern swiper`}
                      width={"100%"}
                      height={"100%"}
                    />
                  </div>
                  <div className="blog-content-detail">
                    <span>March 12, 2020</span>
                    <h3 className="site-title site-title-small">
                      Again, customers liked to be affirmed in their decisions.
                      This phase communicates that if the customer buys your
                      products
                    </h3>
                    <Link to="/" className="button button-transparent">
                       Read More
                      <FaArrowRightLong />
                    </Link>
                    <a className="button button-transparent" href="#"></a>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="blog-section-content">
                  <div className="blog-content-image">
                    <img
                      src={BlogImageSix}
                      alt={`blog pattern swiper`}
                      width={"100%"}
                      height={"100%"}
                    />
                  </div>
                  <div className="blog-content-detail">
                    <span>March 12, 2020</span>
                    <h3 className="site-title site-title-small">
                      Again, customers liked to be affirmed in their decisions.
                      This phase communicates that if the customer buys your
                      products
                    </h3>
                    <Link to="/" className="button button-transparent">
                       Read More
                      <FaArrowRightLong />
                    </Link>
                    <a className="button button-transparent" href="#"></a>
                  </div>
                </div>
              </SwiperSlide>
              <div className="arrow-btn">
                <button
                  className="button-transparent custom-button-prev"
                  aria-label="Previous Slide"
                >
                  <FaArrowLeft size={20} />
                </button>
                <button
                  className="button-transparent custom-button-next"
                  aria-label="Next Slide"
                >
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
