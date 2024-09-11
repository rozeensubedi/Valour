import React from "react"
import { Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/pagination"
import BannerStyle from "./banner.style"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function Banner() {
  const data = useStaticQuery(graphql`
    query travelBanner {
      allTravelJson {
        edges {
          node {
            travelBannerItems {
              activities
              country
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

  const { travelBannerItems } = data.allTravelJson.edges[0].node

  return (
    <BannerStyle aria-label="banner">
      <div className="site-section section-spacing-medium site-banner-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4 column-sm-12 mb-sm-20">
              <header className="section-header">
                <span className="banner-sub-title">Book With Us!</span>
                <h2 className="site-title site-title-large">
                  Discover Your Next <span>Adventure</span>
                </h2>
                <div className="section-subtitle">
                  Uncover incredible destinations with unbeatable offers.
                  Whether you're looking to dine, shop, or explore, find the
                  most exciting places around the globe.
                </div>
              </header>
              <p></p>
            </div>
            <div className="column column-8 column-sm-12">
              <div className="banner-section-swiper">
                <Swiper
                  // install Swiper modules
                  modules={[Pagination]}
                  spaceBetween={20}
                  slidesPerView={1}
                  centeredSlides={true}
                  loop={true}
                  breakpoints={{
                    991: {
                      slidesPerView: 3,
                    },
                  }}
                  pagination={{ clickable: true }}
                  onSwiper={swiper => {}}
                  onSlideChange={() => {}}
                >
                  {travelBannerItems &&
                    travelBannerItems.map(
                      ({ image, activities, country }, index) => {
                        const newImage = getImage(image.childImageSharp)
                        return (
                          <SwiperSlide key={`${country}-${index}`}>
                            <div className="banner-section-content">
                              <div className="banner-content-image">
                                <img
                                  src={newImage.images.fallback.src}
                                  alt={country}
                                  height={"100%"}
                                  width={"100%"}
                                />
                              </div>
                              <div className="banner-content-detail">
                                <h3 className="site-title site-title-big">
                                  {country}
                                </h3>
                                <span>{activities} Activities to do</span>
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
        </div>
      </div>
    </BannerStyle>
  )
}

export default Banner
