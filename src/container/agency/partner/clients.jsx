import React from "react"
import { ClientWrapper } from "./client.style"
import { graphql, useStaticQuery } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

function Clients() {
  const data = useStaticQuery(graphql`
    query agencyClients {
      allAgencyJson {
        edges {
          node {
            agencyOurClient {
              alt
              img {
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

  const { agencyOurClient } = data.allAgencyJson.edges[0].node

  return (
    <ClientWrapper>
      <div className="site-section site-partner-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4 column-sm-12 mb-sm-50">
              <header className="section-header">
                <span className="sub-title">Our Client</span>
                <h3 className="site-title site-title-big">
                  Modern Experience With Brands
                </h3>
              </header>
            </div>
            <div className="column column-8 column-sm-12">
              <div className="site-partner-logos">
                {agencyOurClient &&
                  agencyOurClient.map((client, idx) => {
                    const imageData = getImage(
                      client.img.childImageSharp.gatsbyImageData
                    )
                    return (
                      <div key={`clients${idx}`} className="partner-logo">
                        <GatsbyImage
                          image={imageData}
                          alt={client.alt}
                          loading="lazy"
                        />
                      </div>
                    )
                  })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ClientWrapper>
  )
}

export default Clients
