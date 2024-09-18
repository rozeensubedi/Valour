import React, { memo } from "react"
import { FeaturedStyle } from "./featured.style"
import PlaceholderPortrait from "../../../common/assets/images/placeholder-portrait.webp"
import FeaturedItem from "./featured-item/featured-item"
import ClientSectionImage from "./client-section-image/client-section-image"
import { graphql, useStaticQuery } from "gatsby"
const Featured = memo(() => {
  const data = useStaticQuery(graphql`
    query agencyBestFeatured {
      allAgencyJson {
        edges {
          node {
            agencyBestFeatured {
              description
              title
              image {
                alt
                src {
                  childImageSharp {
                    gatsbyImageData
                  }
                }
              }
            }
          }
        }
      }
    }
  `)

  const { agencyBestFeatured } = data.allAgencyJson.edges[0].node

  return (
    <FeaturedStyle>
      <div id="features" className="site-section site-featured-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">BEST Featured</span>
            <h2 className="site-title site-title-big">Our Best Featured</h2>
          </header>
          <div className="column-row">
            <div className="column column-8 column-md-12 column-sm-12">
              <div className="featured-left-content">
                {agencyBestFeatured &&
                  agencyBestFeatured.map(
                    ({ image, title, description }, index) => {
                      return (
                        <FeaturedItem
                          key={`${title}-${index}`}
                          title={title}
                          img={image}
                          description={description}
                        />
                      )
                    }
                  )}
              </div>
            </div>
            <ClientSectionImage
              image={PlaceholderPortrait}
              clientNo="4200+"
              text="Satisfied Clients"
              buttonText="View All Service"
            />
          </div>
        </div>
      </div>
    </FeaturedStyle>
  )
})
export default Featured
