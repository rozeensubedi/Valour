import React from "react"
import { Pagination, Autoplay } from "swiper/modules"

import { Swiper, SwiperSlide } from "swiper/react"

import TeamStyle from "./team.style"
import { graphql, Link, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"
import { socialIcons } from "../../../common/data/social-icons"

function Team() {
  const data = useStaticQuery(graphql`
    query healthcareDoctors {
      allHealthcareJson {
        edges {
          node {
            healthcareOurDoctors {
              animationAttribute
              designation
              name
              socialLinks {
                icon
                link
              }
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

  const { healthcareOurDoctors } = data.allHealthcareJson.edges[0].node

  return (
    <TeamStyle>
      <div className="site-section site-team-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-8 column-xs-12">
              <header className="section-header">
                <span className="sub-title">Our Doctors</span>
                <h2 className="site-title site-title-big">
                  Meet Our Expert Specialists
                </h2>
              </header>
            </div>
            <div className="column column-4 column-xs-12">
              <Link className="button button-rounded-small" to="/">
                See All Doctors
              </Link>
            </div>
          </div>
          <div className="team-section-slider">
            <Swiper
              // install Swiper modules
              modules={[Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              loop={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                768: {
                  slidesPerView: 2,
                },
                992: {
                  slidesPerView: 3,
                },
              }}
              pagination={{ clickable: true }}
              onSwiper={swiper => {}}
              onSlideChange={() => {}}
            >
              {healthcareOurDoctors &&
                healthcareOurDoctors.map(
                  (
                    {
                      name,
                      designation,
                      socialLinks,
                      image,
                      animationAttribute,
                    },
                    index
                  ) => {
                    const newImage = getImage(image.childImageSharp)

                    return (
                      <SwiperSlide
                        key={`healthcareOurDoctors-swiper-slide=${index}`}
                      >
                        <div
                          className="team-section-content"
                          data-aos={animationAttribute}
                        >
                          <div className="team-content-image">
                            {/* <GatsbyImage image={newImage} alt="Team" /> */}
                            <img
                              src={newImage.images.fallback.src}
                              alt={`Team ${index}`}
                            />
                          </div>
                          <div className="team-content-detail text-center">
                            <span className="team-sub-title">
                              {designation}
                            </span>
                            <h3 className="site-title site-title-medium">
                              {name}
                            </h3>
                            <ul className="team-social-link">
                              {socialLinks &&
                                socialLinks.map(({ link, icon }, index) => {
                                  const Icon = socialIcons[icon];

                                  return (
                                    <li key={`socialLink-team-${index}`}>
                                      <a href={link} aria-label="social-icon">
                                     {<Icon/>}
                                      </a>
                                    </li>
                                  )
                                })}
                            </ul>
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
    </TeamStyle>
  )
}

export default Team
