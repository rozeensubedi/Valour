import React from "react"
import PopularCausesStyle from "./popular-causes.style"
import { IoMdArrowRoundForward } from "react-icons/io"
import Box from "@mui/material/Box"
import Slider from "@mui/material/Slider"
import { styled } from "@mui/material/styles"
import { Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import { graphql, Link, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function valuetext(value) {
  return `${value}°C`
}

const CustomSlider = styled(Slider)({
  "& .MuiSlider-thumb": {
    width: 15, // Adjust the width of the thumb
    height: 15, // Adjust the height of the thumb
  },
})

function PopularCauses() {

  const data = useStaticQuery(graphql`
    query charityPopularCause {
  allCharityJson {
    edges {
      node {
        charityPopularCauses {
          description
          link
          nextStep
          progress
          title
          total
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
    `);

    const {charityPopularCauses} = data.allCharityJson.edges[0].node; 

  return (
    <PopularCausesStyle id="causes">
      <div className="site-section site-cause-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Popular Causes</span>
            <h2 className="site-title site-title-big">
              Contribute to Ongoing Efforts and Make a Difference
            </h2>
            <div className="section-subtitle">
              Your donation plays a vital role in driving impactful initiatives,
              uplifting lives, and creating lasting improvements in communities
              in need.
            </div>
          </header>
          <div className="causes-swiper-wrapper">
            <Swiper
              // install Swiper modules
              modules={[Pagination]}
              spaceBetween={30}
              loop={true}
              slidesPerView={1}
              pagination={{ clickable: true }}
              breakpoints={{
                767: {
                  slidesPerView: 2,
                },
                1200: {
                  slidesPerView: 3,
                },
              }}
            >
              {charityPopularCauses &&
                charityPopularCauses.map(
                  (
                    { image, progress, total, title, nextStep, link },
                    index
                  ) => {
                    const newImage = getImage(image.childImageSharp);
                    const progressPercentage = (
                      (progress / total) *
                      100
                    ).toFixed(2)
                    return (
                      <SwiperSlide key={`${title}-${index}`}>
                        <div className="cause-content-detail">
                          <div className="cause-content-image">
                            <img src={newImage.images.fallback.src} alt={title} loading="lazy" />
                          </div>
                          <div className="cause-progress-bar">
                            <span className="progress-bar-number">
                              {progressPercentage}%
                            </span>
                            <Box>
                              <CustomSlider
                                disabled
                                aria-label="Donation Progress"
                                value={Number(progressPercentage)}
                                getAriaValueText={valuetext}
                                color="secondary"
                              />
                            </Box>
                            <p>
                              <span>${progress}</span> Donated of{" "}
                              <span>${total}</span> Goals
                            </p>
                          </div>
                          <div className="cause-donation-content">
                            <h3 className="site-title site-title-medium">
                              {title}
                            </h3>
                            <div className="cause-donation-amount mb-20">
                              <div className="donation-amount-list">
                                <span className="donation-amount">
                                  ${total}
                                </span>
                                <span className="donation-title">Goal</span>
                              </div>
                              <div className="donation-amount-list">
                                <span className="donation-amount">
                                  ${progress}
                                </span>
                                <span className="donation-title">Raised</span>
                              </div>
                              <div className="donation-amount-list">
                                <span className="donation-amount">
                                  ${nextStep}
                                </span>
                                <span className="donation-title">To Go</span>
                              </div>
                            </div>
                            <Link
                              to={link}
                              className="button button-block button-rounded-medium"
                              aria-label={`Donate to ${title}`}
                            >
                              <span>Donate Now</span>
                              <IoMdArrowRoundForward
                                size={20}
                                aria-hidden="true"
                              />
                            </Link>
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
    </PopularCausesStyle>
  )
}

export default PopularCauses
