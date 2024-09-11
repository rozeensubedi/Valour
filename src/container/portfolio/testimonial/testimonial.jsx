import React from "react"
import TestimonialStyle from "./testimonial.style"
import { BiSolidQuoteRight } from "react-icons/bi"
import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"
import { socialIcons } from "../../../common/data/social-icons"

function Testimonials() {
  const data = useStaticQuery(graphql`
    query portfolioTestimonial {
      allPortfolioJson {
        edges {
          node {
            portfolioTestimonials {
              alt
              description
              name
              stars
              designation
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

  const { portfolioTestimonials } = data.allPortfolioJson.edges[0].node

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
              {portfolioTestimonials &&
                portfolioTestimonials.map(
                  (
                    { alt, description, name, stars, designation, image },
                    index
                  ) => {
                    const newImage = getImage(image.childImageSharp)
                    return (
                      <SwiperSlide key={`${name}-${index}`}>
                        <div className="testimonial-section-content">
                          <div className="column-row">
                            <div className="column column-5 column-sm-12 mb-sm-30">
                              <div className="testimonial-left-content">
                                <div className="testimonial-content-image">
                                  <img
                                    src={newImage.images.fallback.src}
                                    alt={alt}
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="column column-7 column-sm-12">
                              <div className="testimonial-right-content">
                                <div className="testimonial-top-content">
                                  <ul className="rating-stars">
                                    {stars &&
                                      stars.map((starItem, index) => {
                                        const Icon = socialIcons[starItem]
                                        return (
                                          <Icon
                                            key={`${starItem}-${index}`}
                                            size={20}
                                            color="#FFAE00"
                                          />
                                        )
                                      })}
                                  </ul>
                                  <span>
                                    <BiSolidQuoteRight
                                      size={90}
                                      color="#d4cce4"
                                    />
                                  </span>
                                </div>
                                <p>{description}</p>
                                <div className="testimonial-bottom-content">
                                  <div className="client-name-detail">
                                    <h3 className="site-title site-title-small">
                                      {name}
                                    </h3>
                                    <span>{designation}</span>
                                  </div>
                                  <span className="slider-number">
                                    0{index + 1}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    )
                  }
                )}
            </Swiper>
          </div>
        </div>
      </div>
    </TestimonialStyle>
  )
}

export default Testimonials
