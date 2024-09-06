import React from "react"
import ServiceStyle from "./services.style"
import ServiceItem from "./service-item/service-item"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function Service() {
  const data = useStaticQuery(graphql`
    query healthcareServiceQuery {
      allHealthcareJson {
        edges {
          node {
            healthcareServices {
              animationAttribute
              buttonText
              content
              link
              name
              title
              shapeImage {
                childImageSharp {
                  gatsbyImageData
                }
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

  const { healthcareServices } = data.allHealthcareJson.edges[0].node

  return (
    <ServiceStyle>
      <div className="site-section site-service-section">
        <div className="wrapper">
          <div className="column-row mb-40">
            <div className="column column-12">
              <header className="text-center mb-50">
                <span className="sub-title">OUR SERVICES</span>
                <h2 className="site-title site-title-big">
                  Explore Our Most Popular Medical Services
                </h2>
              </header>
            </div>
          </div>
          <div className="column-row">
            {healthcareServices &&
              healthcareServices.map(
                (
                  {
                    image,
                    shapeImage,
                    name,
                    title,
                    content,
                    buttonText,
                    link,
                    animationAttribute,
                  },
                  index
                ) => {
                  const newImage = getImage(image.childImageSharp)
                  const newShapeImage = getImage(shapeImage.childImageSharp)
                  return (
                    <ServiceItem
                      key={`services-${index}`}
                      index={index}
                      animationAttribute={animationAttribute}
                      shapeImage={newShapeImage}
                      image={newImage}
                      name={name}
                      title={title}
                      content={content}
                      buttonText={buttonText}
                    />
                  )
                }
              )}
          </div>
        </div>
      </div>
    </ServiceStyle>
  )
}

export default Service
