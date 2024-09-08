import React from "react"
import OurPartnersStyle from "./our-partners.style"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"

// Import Swiper styles
import "swiper/css"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function OurPartners({ partners }) {
  const data = useStaticQuery(graphql`
    query cryptoOurPartners {
      allCryptoJson {
        edges {
          node {
            cryptoOurPartners {
              childImageSharp {
                gatsbyImageData
              }
            }
          }
        }
      }
    }
  `)

  const { cryptoOurPartners } = data.allCryptoJson.edges[0].node

  return (
    <OurPartnersStyle>
      <div className="site-section site-partner-section">
        <div className="wrapper">
          <div className="partners-wrapper">
            <Swiper
              // install Swiper modules
              loop={true}
              slidesPerView={2}
              autoplay={{
                delay: 6000,
                disableOnInteraction: false,
              }}
              onSwiper={swiper => {}}
              onSlideChange={() => {}}
              modules={[Autoplay]}
              breakpoints={{
                767: {
                  slidesPerView: 3,
                },
                991: {
                  slidesPerView: 4,
                },
                1200: {
                  slidesPerView: 5,
                },
              }}
            >
              {cryptoOurPartners &&
                cryptoOurPartners.map((partnerImg, index) => {
                  const newImage = getImage(partnerImg.childImageSharp)
                  return (
                    <SwiperSlide key={`our-partner-${index}`}>
                      <div className="partner-content-image">
                        <img
                          src={newImage.images.fallback.src}
                          alt="Partner"
                          loading="lazy"
                        />
                      </div>
                    </SwiperSlide>
                  )
                })}
            </Swiper>
          </div>
        </div>
      </div>
    </OurPartnersStyle>
  )
}

export default OurPartners
