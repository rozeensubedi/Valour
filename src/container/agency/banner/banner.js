import React, { memo } from "react"
import { BannerStyle } from "./banner.style"
import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import BannerItem from "./banner-item/banner-item"
import { graphql, useStaticQuery } from "gatsby"

const Banner = memo(() => {
  const data = useStaticQuery(graphql`
    query agencyBanner {
      allAgencyJson {
        edges {
          node {
            agencyHeaderBanner {
              content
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

  const { agencyHeaderBanner } = data.allAgencyJson.edges[0].node

  return (
    <BannerStyle>
      <div id="home" className="site-section site-banner-section">
        <div className="banner-section-swiper">
          <Swiper
            // install Swiper modules
            modules={[Navigation, Pagination]}
            spaceBetween={0}
            loop={true}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            scrollbar={{ draggable: true }}
            onSlideChange={() => {}}
            aria-live="polite"
          >
            {agencyHeaderBanner &&
              agencyHeaderBanner.map(
                ({ semiTitle, title, content, image }, idx) => {
                  return (
                    <SwiperSlide key={`swiperslide${idx}`}>
                      <BannerItem
                        idx={idx}
                        image={image}
                        semiTitle={semiTitle}
                        title={title}
                        content={content}
                      />
                    </SwiperSlide>
                  )
                }
              )}
          </Swiper>
        </div>
      </div>
    </BannerStyle>
  )
})

export default Banner
