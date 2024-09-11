import React from "react"
import TestimonialItem from "./testimonial-item/testimonial-item"

import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import TestimonialStyleWrapper from "./testimonial.style"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function Testimonials() {
  const data = useStaticQuery(graphql`
    query healtcareTestimonial {
      allHealthcareJson {
        edges {
          node {
            healthcareTestimonials {
              animationAttribute
              content
              designation
              name
              stars
              imageQuote {
                publicURL
              }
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

  const { healthcareTestimonials } = data.allHealthcareJson.edges[0].node

  return (
    <TestimonialStyleWrapper>
      <div className="site-section site-testimonial-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Testimonials</span>
            <h2 className="site-title site-title-big">
              What Our Customers Are Saying
            </h2>
          </header>

          <div className="testimonial-section-content">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={30}
              loop={true}
              slidesPerView={1}
              breakpoints={{
                992: {
                  slidesPerView: 2,
                },
              }}
              navigation={false}
              pagination={true}
              onSwiper={swiper => {}}
              onSlideChange={() => {}}
            >
              {healthcareTestimonials &&
                healthcareTestimonials.map(
                  (
                    {
                      stars,
                      content,
                      image,
                      name,
                      imageQuote,
                      designation,
                      animationAttribute = "",
                    },
                    index
                  ) => {
                    const newImage = getImage(image.childImageSharp)

                    return (
                      <SwiperSlide key={`testimonial-slider-${index}`}>
                        <TestimonialItem
                          key={`testimonial-map-${index}`}
                          stars={stars}
                          animationAttribute={animationAttribute}
                          content={content}
                          image={newImage}
                          name={name}
                          imageQuote={imageQuote.publicURL}
                          designation={designation}
                        />
                      </SwiperSlide>
                    )
                  }
                )}
            </Swiper>
          </div>
        </div>
      </div>
    </TestimonialStyleWrapper>
  )
}

export default Testimonials
