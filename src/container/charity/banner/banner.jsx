import React from "react"
import BannerStyle from "./banner.style"
import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import BannerSectionItem from "./banner-section-item/banner-section-item"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function Banner() {
  const data = useStaticQuery(graphql`
    query charityBanner {
      allCharityJson {
        edges {
          node {
            charityBanner {
              link
              subTitle
              title
              description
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

  const {charityBanner} = data.allCharityJson.edges[0].node;

  return (
    <BannerStyle id="home">
      <div className="site-section site-banner-section">
        <div className="banner-swiper-wrapper">
          <Swiper
            // install Swiper modules
            modules={[Navigation, Pagination]}
            spaceBetween={0}
            slidesPerView={1}
            loop={true}
            navigation
            pagination={{ clickable: true }}
            scrollbar={{ draggable: true }}
            onSwiper={swiper => {}}
            onSlideChange={() => {}}
          >
            {charityBanner &&
              charityBanner.map(
                ({ subTitle, title, description, image, link }, index) => {
                  let newImage = getImage(image.childImageSharp);
                  return (
                    <SwiperSlide key={`${title}-${index}`}>
                      <BannerSectionItem
                        subTitle={subTitle}
                        title={title}
                        description={description}
                        image={newImage}
                        link={link}
                        imageAlt={`Banner image for ${title}`}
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
