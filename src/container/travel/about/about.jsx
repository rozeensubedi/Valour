import React from "react"
import AboutStyle from "./about.style"
import AboutImgOne from "../../../common/assets/images/travel/about/about-image-one.webp"
import AboutImgTwo from "../../../common/assets/images/travel/about/about-image-two.webp"
import AboutIcon from "../../../common/assets/images/travel/about/about-icon-three.webp"
import AboutItem from "./about-item/about-item"
import { graphql, Link, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function About() {
  const data = useStaticQuery(graphql`
    query travelAbout {
      allTravelJson {
        edges {
          node {
            travelAboutItems {
              content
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

  const { travelAboutItems } = data.allTravelJson.edges[0].node

  return (
    <AboutStyle id="about" aria-label="About Our Company">
      <div className="site-section section-spacing-medium site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-md-12 column-sm-12 mb-md-50 mb-sm-50">
              <div className="about-left-content">
                <div className="about-image about-image-one">
                  <img
                    src={AboutImgOne}
                    alt="About one"
                    height={"100%"}
                    width={"100%"}
                    loading="lazy"
                  />
                </div>
                <div className="about-image about-image-second">
                  <span className="shape-icon">
                    <img
                      src={AboutIcon}
                      alt="About "
                      height={"100%"}
                      width={"100%"}
                      loading="lazy"

                    />
                  </span>
                  <img
                    src={AboutImgTwo}
                    alt="About two"
                    height={"100%"}
                    width={"100%"}
                    loading="lazy"

                  />
                </div>
              </div>
            </div>
            <div className="column column-6 column-md-12 column-sm-12">
              <div className="about-right-content">
                <header className="section-header">
                  <span className="sub-title">About our company</span>
                  <h2 className="site-title site-title-big">
                    Journey Beyond Expectations with Us
                  </h2>
                </header>
                <div className="about-features-content mb-40">
                  {travelAboutItems &&
                    travelAboutItems.map(({ image, title, content }, index) => {
                      const newImage = getImage(image.childImageSharp)
                      return (
                        <AboutItem
                          key={`${title}- ${index}`}
                          image={newImage}
                          title={title}
                          content={content}
                        />
                      )
                    })}
                </div>
                <Link to="/" className="button">
                  Find out more
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AboutStyle>
  )
}

export default About
