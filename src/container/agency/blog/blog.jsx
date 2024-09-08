import React from "react"
import BlogStyle from "./blog.style"
import { FaArrowLeft, FaArrowRightLong } from "react-icons/fa6"

import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

import { FaArrowRight } from "react-icons/fa6"
import { graphql, Link, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function Blog() {
  const data = useStaticQuery(graphql`
    query agencyBlogs {
      allAgencyJson {
        edges {
          node {
            agencyBlogs {
              buttonText
              content
              date
              link
              title
              image {
                childImageSharp {
                  gatsbyImageData
                }
              }
            }
          }
        }
      }
    }
  `)

  const { agencyBlogs } = data.allAgencyJson.edges[0].node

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
              {agencyBlogs &&
                agencyBlogs.map(
                  (
                    { date, image, title, contnet, link, buttonText },
                    index
                  ) => {
                    const newImage = getImage(image.childImageSharp)

                    return (
                      <SwiperSlide key={`${title}-${index}`}>
                        <div className="blog-section-content">
                          <div className="blog-content-image">
                            <img
                              src={newImage.images.fallback.src}
                              alt={`blog pattern swiper`}
                              width={"100%"}
                              height={"100%"}
                            />
                          </div>
                          <div className="blog-content-detail">
                            <span>{date}</span>
                            <h3 className="site-title site-title-small">
                              {title}
                            </h3>
                            <Link
                              to={link}
                              className="button button-transparent"
                            >
                              {buttonText}
                              <FaArrowRightLong />
                            </Link>
                            <Link
                              className="button button-transparent"
                              to={link}
                            ></Link>
                          </div>
                        </div>
                      </SwiperSlide>
                    )
                  }
                )}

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
