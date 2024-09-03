import React from "react"
import TestimonialStyle from "./testimonial.style"
import { Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import TestimonialItem from "./testimonial-item/testimonial-item"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function Testimonials() {
  const data = useStaticQuery(graphql`
    query hotelTestimonial {
      allHotelJson {
        edges {
          node {
            hotelTestimonials {
              content
              date
              name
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
  `);

  const {hotelTestimonials} = data.allHotelJson.edges[0].node;


  return (
    <TestimonialStyle id="testimonials">
      <div className="site-section site-testimonial-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Testimonials</span>
            <h2 className="site-title site-title-big">What Clients Says</h2>
          </header>
          <div className="testimonial-section-content">
            <Swiper
              // install Swiper modules
              modules={[Pagination]}
              spaceBetween={30}
              loop={true}
              slidesPerView={1}
              aria-live="polite"
              pagination={{ clickable: true }}
              onSwiper={swiper => {}}
              onSlideChange={() => {}}
            >
              {hotelTestimonials.length > 0 &&
                hotelTestimonials.map(({ name, image, date, content }, index) => {
                  const newImage = getImage(image.childImageSharp);
                  return (
                    <SwiperSlide key={`${name}-${index}`}>
                      <TestimonialItem
                        image={newImage}
                        date={date}
                        name={name}
                        content={content}
                      />
                    </SwiperSlide>
                  )
                })}
            </Swiper>
          </div>
        </div>
      </div>
    </TestimonialStyle>
  )
}

export default Testimonials
