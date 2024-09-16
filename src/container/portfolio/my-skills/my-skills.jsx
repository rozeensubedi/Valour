import React from "react"
import MySkillsStyle from "./my-skills.style"

import { Navigation, Pagination, Autoplay } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function MySkills() {
  const data = useStaticQuery(graphql`
    query portfolioMySkills {
      allPortfolioJson {
        edges {
          node {
            portfolioMySkills {
              percentage
              text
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

  const { portfolioMySkills } = data.allPortfolioJson.edges[0].node

  return (
    <MySkillsStyle id="skills">
      <div className="site-section site-skill-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">thingsto know</span>
            <h2 className="site-title site-title-big">My Skills</h2>
            <div className="section-subtitle">
              We put your ideas and thus your wishes in the form of a unique web
              project that inspires you and you customers.
            </div>
          </header>
          <div className="skill-section-swiper">
            <Swiper
              // install Swiper modules
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              loop={true}
              pagination={{ clickable: true, ariaLabel: "Skill navigation" }}              autoplay={{
                delay: 6000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                567: {
                  slidesPerView: 2,
                },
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
              onSwiper={swiper => {}}
              onSlideChange={() => {}}
            >
              {portfolioMySkills &&
                portfolioMySkills.map(({ image, text, percentage }, index) => {
                  const newImage = getImage(image.childImageSharp)
                  return (
                    <SwiperSlide key={`${text}-${index}`}>
                      <div className="skill-section-content text-center">
                        <div className="skill-inner-contnet">
                          <div className="skill-content-image">
                            <img
                              src={newImage.images.fallback.src}
                              alt={`Skill related to ${text}`}
                            />
                          </div>
                          <span className="skill-percentage">{percentage}</span>
                        </div>
                        <p>{text}</p>
                      </div>
                    </SwiperSlide>
                  )
                })}
            </Swiper>
          </div>
        </div>
      </div>
    </MySkillsStyle>
  )
}

export default MySkills
