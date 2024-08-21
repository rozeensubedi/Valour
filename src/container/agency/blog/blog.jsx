import React from "react"
import BlogStyle from "./blog.style"

import PatternImage from "../../../common/assets/images/agency/blogs/pattern-1.jpg"
import { FaArrowRightLong } from "react-icons/fa6"

import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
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
              slidesPerView={3}
              scrollbar={{ draggable: true }}
              onSlideChange={() => {}}
              aria-live="polite"
            >
              <SwiperSlide>
                <div className="blog-item">
                  <img src={PatternImage} />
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
                  <img src={PatternImage} />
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
                  <img src={PatternImage} />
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
                  <img src={PatternImage} />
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
            </Swiper>
          </div>
        </div>
      </div>
    </BlogStyle>
  )
}

export default Blog
