import React from "react"
import TestimonialStyle from "./testimonial.style"
import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"
import TestimonialItem from "./testimonial-item/testimonial-item"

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
                        <TestimonialItem
                          image={newImage}
                          alt={alt}
                          stars={stars}
                          description={description}
                          name={name}
                          designation={designation}
                          index={index}
                        />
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
