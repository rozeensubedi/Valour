import React from "react"
import PopularToursStyle from "./popular-tours.style"
import { graphql, Link, useStaticQuery } from "gatsby"
import { FaArrowRightLong } from "react-icons/fa6"
import PopularTourItem from "./popular-tour-item/popular-tour-item"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import { getImage } from "gatsby-plugin-image"

function PopularTours() {
  const data = useStaticQuery(graphql`
    query travelPopularTours {
      allTravelJson {
        edges {
          node {
            travelPopularTours {
              currentPrice
              duration
              link
              previousPrice
              reviewCount
              ribbon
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

  const {travelPopularTours} = data.allTravelJson.edges[0].node;

  return (
    <PopularToursStyle id="popular-tours" aria-label="Popular Tours">
      <div className="site-section section-spacing-medium site-popular-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <h2 className="site-title site-title-big">Popular Tours</h2>
            <Link to="/" className="subtitle-link">
              <span>View All Popular Tours</span>
              <FaArrowRightLong size={16} aria-hidden="true" />
            </Link>
          </header>
          <div className="popular-tour-swiper">
            <Swiper
              modules={[Navigation]}
              spaceBetween={30}
              slidesPerView={1}
              loop={true}
              navigation
              breakpoints={{
                767: {
                  slidesPerView: 2,
                },
                1200: {
                  slidesPerView: 3,
                },
              }}
              onSwiper={swiper => {}}
              onSlideChange={() => {}}
            >
              {travelPopularTours &&
                travelPopularTours.map(
                  (
                    {
                      image,
                      title,
                      duration,
                      reviewCount,
                      previousPrice,
                      currentPrice,
                      link,
                      ribbon,
                    },
                    index
                  ) => {
                    const newImage = getImage(image.childImageSharp);
                    return (
                      <SwiperSlide key={`${title}-${index}`}>
                        <PopularTourItem
                          ribbon={ribbon}
                          image={newImage}
                          title={title}
                          duration={duration}
                          reviewCount={reviewCount}
                          previousPrice={previousPrice}
                          currentPrice={currentPrice}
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
    </PopularToursStyle>
  )
}

export default PopularTours
