import React from "react"
import BannerStyle from "./banner.style"
import { Pagination, EffectFade, Autoplay } from "swiper/modules"

import { Swiper, SwiperSlide } from "swiper/react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/effect-fade"
import "swiper/css/navigation"
import "swiper/css/pagination"
import BannerItem from "./banner-item/banner-item"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function Banner() {
  const data = useStaticQuery(graphql`
    query healthcareBanner {
      allHealthcareJson {
        edges {
          node {
            healthcareBannerContent {
              buttonText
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

  const { healthcareBannerContent } = data.allHealthcareJson.edges[0].node


  return (
    <BannerStyle>
      <div className="site-section site-banner-section">
        <div className="wrapper">
          <Swiper
            // install Swiper modules
            modules={[Pagination, EffectFade, Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            effect={"fade"}
            loop={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            scrollbar={{ draggable: true }}
            onSwiper={swiper => {}}
            onSlideChange={() => {}}
            aria-live="polite"
          >
            {healthcareBannerContent &&
              healthcareBannerContent.map(
                ({ title, content, buttonText, link, image }, index) => {
                  const newImage = getImage(image.childImageSharp);
                  return (
                    <SwiperSlide key={`${index}-banner`}>
                      <BannerItem
                        title={title}
                        content={content}
                        buttonText={buttonText}
                        link={link}
                        image={newImage}
                        alt={`Banner ${index + 1}`}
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
}

export default Banner
