import React from "react"
import PartnerStyle from "./partner.style"
import { graphql, useStaticQuery } from "gatsby"
import {  getImage } from "gatsby-plugin-image"

function Partner() {
  const data = useStaticQuery(graphql`
    query healthcarePartner {
      allHealthcareJson {
        edges {
          node {
            healthcareOurPartners {
              childImageSharp {
                gatsbyImageData
              }
            }
          }
        }
      }
    }
  `)

  const { healthcareOurPartners } = data.allHealthcareJson.edges[0].node

  return (
    <PartnerStyle>
      <div className="site-section site-partner-section">
        <div className="wrapper">
          <div className="column-row">
            {healthcareOurPartners &&
              healthcareOurPartners.map((image, index) => {
                const newImage = getImage(image.childImageSharp)
                return (
                  <div
                    key={`healthcareOurPartners-${index}`}
                    className="column column-3 column-xs-6"
                  >
                    <div className="partner-content-image">
                      {/* <GatsbyImage image={newImage} alt="Partner" /> */}
                      <img src={newImage.images.fallback.src} alt="Partner" />
                    </div>
                  </div>
                )
              })}
          </div>
        </div>
      </div>
    </PartnerStyle>
  )
}

export default Partner
