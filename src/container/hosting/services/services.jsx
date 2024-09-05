import React from "react"
import HostingServicesStyle from "./services.style"
import ServiceCard from "./service-card/service-card"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"
function Services() {
  const data = useStaticQuery(graphql`
    query hostingServices {
      allHostingJson {
        edges {
          node {
            hostingOurServices {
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

  const { hostingOurServices } = data.allHostingJson.edges[0].node

  return (
    <HostingServicesStyle className="site-section site-service-section">
      <div className="wrapper">
        <header className="section-header">
          <h2 className="site-title site-title-big">
            Comprehensive Web Hosting Solutions for You
          </h2>
          <div className="section-subtitle">
            Explore tailored hosting options for every need, offering reliable,
            secure, and scalable solutions to empower your online journey.
          </div>
        </header>
      </div>
      <div className="wrapper">
        <div className="column-row">
          {hostingOurServices &&
            hostingOurServices.map(({ title, image, content }, index) => {
              let newImage = getImage(image.childImageSharp)

              return (
                <ServiceCard
                  key={`ourServices${index}`}
                  classes="column column-4 column-sm-6 column-xs-12 mb-30"
                  title={title}
                  img={newImage}
                  paragraphContent={content}
                  footerTitle="Starting at:"
                  footerTitleSpan="$20.00/mo"
                  buttonLink="#"
                />
              )
            })}
        </div>
      </div>
    </HostingServicesStyle>
  )
}
export default Services
