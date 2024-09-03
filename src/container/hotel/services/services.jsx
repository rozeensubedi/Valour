import React from "react"
import ServicesStyle from "./services.style"
import { Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import ServiceItem from "./service-item/service-item"
import ServiceContentItem from "./service-content-item/service-content-item"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function Services() {
  const data = useStaticQuery(graphql`
    query hotelService {
      allHotelJson {
        edges {
          node {
            hotelActivites {
              text
              image {
                childImageSharp {
                  gatsbyImageData
                }
              }
            }
            hotelServices {
              content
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

  const { hotelActivites, hotelServices } = data.allHotelJson.edges[0].node

  return (
    <ServicesStyle id="services">
      <div className="site-section site-service-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Our Services & Activites</span>
            <h2 className="site-title site-title-big">
              Explore a Premier Destination
            </h2>
            <div className="section-subtitle">
              Enjoy unparalleled luxury at our 5-star resort in the Fiji
              Islands. Experience tranquility and sophistication in an exclusive
              paradise.
            </div>
          </header>
          <div className="service-items-list">
            <ul>
              {hotelActivites &&
                hotelActivites.map(({ image, text }, index) => {
                  const newImage = getImage(image.childImageSharp)

                  return (
                    <ServiceItem
                      key={`activity-${index}`}
                      serviceImage={newImage}
                      text={text}
                    />
                  )
                })}
            </ul>
          </div>
          <div className="services-section-content">
            <div className="wrapper">
              <Swiper
                modules={[Pagination]}
                loop={true}
                nextbutton={".swiper-button-next"}
                prevbutton={".swiper-button-prev"}
                spaceBetween={50}
                grabCursor={true}
                pagination={false}
                scrollbar={{ draggable: true }}
                aria-label="Service Content Carousel"
                breakpoints={{
                  0: {
                    slidesPerView: 1,
                  },
                  768: {
                    slidesPerView: 2,
                  },
                  1100: {
                    slidesPerView: 3,
                  },
                }}
              >
                {hotelServices &&
                  hotelServices.map(
                    ({ image, title, content, link }, index) => {
                      const newImage = getImage(image.childImageSharp)
                      console.log(image);
                      console.log(title);
                      console.log(content);
                      console.log(link);
                      return (
                        <SwiperSlide key={`${title}-${index}`}>
                          <ServiceContentItem
                            image={newImage}
                            title={title}
                            content={content}
                            link={link}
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
    </ServicesStyle>
  )
}

export default Services
