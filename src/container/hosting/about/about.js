import React from "react"
import aboutImgOne from "../../../common/assets/images/hosting/about/about-image-one.webp"
import aboutImgTwo from "../../../common/assets/images/hosting/about/about-image-two.webp"
import AboutStyle from "./about.style"
import AboutFeatureItem from "./about-feature-item"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function About() {
  const data = useStaticQuery(graphql`
    query hostingAboutFeatures {
      allHostingJson {
        edges {
          node {
            hostingAboutFeatureItems {
              imageAlt
              infoContent
              infoTitle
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

  const { hostingAboutFeatureItems } = data.allHostingJson.edges[0].node

  return (
    <AboutStyle className="site-section site-about-section">
      <div className="wrapper">
        <div className="column-row">
          <div className="column column-6 column-md-12 column-sm-12 mb-md-50 mb-sm-50">
            <div className="about-left-content">
              <div className="about-image about-image-one mb-xs-20">
                <img src={aboutImgOne} alt="About Section" loading="lazy" />
              </div>
              <div className="about-image about-image-two">
                <img src={aboutImgTwo} alt="About Section" loading="lazy" />
              </div>
            </div>
          </div>
          <div className="column column-6 column-md-12 column-sm-12">
            <header className="section-header">
              <span className="sub-title">Empowering Your Digital Journey</span>
              <h2 className="site-title site-title-big">
                Your Trusted Partner in Online Success
              </h2>
              <div className="section-subtitle">
                We provide exceptional domain registration, web hosting, and
                support, ensuring your online presence thrives with reliability
                and security.
              </div>
            </header>

            <div className="about-feature-list">
              {hostingAboutFeatureItems &&
                hostingAboutFeatureItems.map(
                  ({ image, imageAlt, infoContent, infoTitle }, index) => {
                    const imageNew = getImage(image.childImageSharp)

                    return (
                      <AboutFeatureItem
                        key={`aboutFeatureItems${index}`}
                        itemClass="about-feature-details"
                        iconWrapperClass="featured-icons"
                        iconImage={imageNew}
                        imageAlt={imageAlt}
                        infoWrapperClass="featured-info"
                        infoTitleClass="site-title site-title-small"
                        infoTitle={infoTitle}
                        infoContent={infoContent}
                      />
                    )
                  }
                )}
            </div>
          </div>
        </div>
      </div>
    </AboutStyle>
  )
}

export default About
