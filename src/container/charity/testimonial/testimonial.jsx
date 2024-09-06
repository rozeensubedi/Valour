import React from "react"
import TestimonialStyle from "./testimonial.style"
import { Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import TestimonialImg from "../../../common/assets/images/charity/testimonial/testimonial-image.webp"
import TestimonialItem from "./testimonial-item/testimonial-item"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function Testimonial() {
  const data = useStaticQuery(graphql`
    query charityTestimonial {
      allCharityJson {
        edges {
          node {
            charityTestimonials {
              description
              designation
              name
              title
              authorImage {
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

  const {charityTestimonials} = data.allCharityJson.edges[0].node;

  return (
    <TestimonialStyle>
      <div className="site-section site-testimonial-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-30">
              <div className="testimonial-section-image">
                <img
                  src={TestimonialImg}
                  alt="Testimonial section image"
                  loading="lazy"
                />{" "}
                {/* Added alt text */}
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <header className="section-header">
                <span className="sub-title">Testimonial</span>
                <h2 className="site-title site-title-big">
                  Changing Lives Together, Stories of Impact and Hope
                </h2>
              </header>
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
                  aria-label="Testimonials carousel"
                >
                  {charityTestimonials &&
                    charityTestimonials.map(
                      (
                        { title, description, authorImage, name, designation },
                        index
                      ) => {
                        const newImage= getImage(authorImage.childImageSharp);
                        return (
                          <SwiperSlide key={`${title}-${index}`}>
                            <TestimonialItem
                              title={title}
                              description={description}
                              authorImage={newImage}
                              name={name}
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
        </div>
      </div>
    </TestimonialStyle>
  )
}

export default Testimonial
