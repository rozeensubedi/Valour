import React from "react"
import OurServiceStyle from "./our-service.style"

import ServiceItem from "./service-item/service-item"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function OurService() {
  const data = useStaticQuery(graphql`
    query charityService {
      allCharityJson {
        edges {
          node {
            charityServices {
              description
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

  const {charityServices} = data.allCharityJson.edges[0].node;

  return (
    <OurServiceStyle>
      <div
        className="site-section site-service-section"
        aria-labelledby="service-section-title"
      >
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12">
              <header className="section-header">
                <span className="sub-title">OUR BEST SERVICE</span>
                <h2 className="site-title site-title-big">
                  Delivering Essential Aid to Transform Lives
                </h2>
              </header>
            </div>
            <div className="column column-6 column-sm-12 mb-sm-50">
              <div className="section-subtitle">
                We provide vital support and resources to those in need,
                addressing immediate challenges and fostering long-term
                solutions. Our mission is to make a meaningful impact and uplift
                communities through dedicated assistance and care.
              </div>
            </div>
          </div>
          <div className="column-row">
            {charityServices &&
              charityServices.map(({ image, title, description, link }, index) => {
                const newImage = getImage(image.childImageSharp)
                return (
                  <div
                    key={`${title}- ${index}`}
                    className="column column-4 column-sm-6 column-xs-12 mb-30"
                  >
                    <ServiceItem
                      image={newImage}
                      title={title}
                      description={description}
                      link={link}
                    />
                  </div>
                )
              })}
          </div>
        </div>
      </div>
    </OurServiceStyle>
  )
}

export default OurService
