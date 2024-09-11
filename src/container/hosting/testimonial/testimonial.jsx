import React, { useEffect, useState } from "react"
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import TestimonialItem from "./testimonial-item/testimonial-item"
import { TestimonialStyle } from "./testimonial.style"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"
function Testimonial() {
  const data = useStaticQuery(graphql`
    query hostingTestimonial {
      allHostingJson {
        edges {
          node {
            hostingTestimonialItems {
              infoContent
              semiTitle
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

  const { hostingTestimonialItems } = data.allHostingJson.edges[0].node

  const [newImages, setNewImages] = useState([])

  useEffect(() => {
    const images = hostingTestimonialItems.map(
      item => item.image.childImageSharp.gatsbyImageData.images.fallback.src
    )
    setNewImages(images)

  }, [hostingTestimonialItems])

  return (
    <TestimonialStyle className="site-section site-testimonial-section">
      <div className="wrapper">
        <header className="section-header">
          <span className="sub-title">What Our Clients Say</span>
          <h2 className="site-title site-title-big">
            Hear Directly From Our Satisfied Customers
          </h2>
        </header>
      </div>
      <div className="wrapper">
        <Swiper
          modules={[EffectFade, Navigation, Pagination, Autoplay]}
          spaceBetween={50}
          effect={"fade"}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          navigation
          pagination={{
            el: ".custom-pagination",
            clickable: true,
            renderBullet: (index, className) => {
              return `<span class="${className} custom-bullet"><img src=${newImages[index]} alt="Swiper pagination Image ${index}" loading="lazy"/></span>`
            },
          }}
          onSwiper={swiper => {}}
          onSlideChange={() => {}}
        >
          {hostingTestimonialItems &&
            hostingTestimonialItems.map(
              ({ image, infoContent, title, semiTitle }, index) => {
                newImages.push(
                  image.childImageSharp.gatsbyImageData.images.fallback.src
                )
                const newImage = getImage(image.childImageSharp)
                return (
                  <SwiperSlide key={`testimonialItems${index}`}>
                    <TestimonialItem
                      itemClass="testimonial-section-content"
                      imageWrapperClass="testimonial-image"
                      image={newImage}
                      altImage="Client Image"
                      infoClass="testimonial-info"
                      infoContent={infoContent}
                      titleClass="site-title site-title-medium"
                      title={title}
                      semiTitleClass="testimonial-sub-title"
                      semiTitle={semiTitle}
                    />
                  </SwiperSlide>
                )
              }
            )}
          <div className="custom-pagination"></div>
        </Swiper>
      </div>
    </TestimonialStyle>
  )
}
export default Testimonial
