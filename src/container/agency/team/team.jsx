import React from "react"
import { TeamStyle } from "./team.style"

import ExpandableImage from "./expandable-image/expandable-image"
import { graphql, useStaticQuery } from "gatsby"

function Team() {
  const data = useStaticQuery(graphql`
    query agencyTeam {
      allAgencyJson {
        edges {
          node {
            agencyExpandableImages {
              alt
              content
              image {
                childImageSharp {
                  gatsbyImageData
                }
              }
              isExpanded
              name
              links {
                link
                text
              }
            }
          }
        }
      }
    }
  `)

  const { agencyExpandableImages } = data.allAgencyJson.edges[0].node


  return (
    <TeamStyle>
      <div className="site-section site-team-section">
        <div className="wrapper">
          <div className="column-row mb-50">
            <div className="column column-6 column-sm-12">
              <header className="section-header">
                <span className="sub-title">OUR BEST TEAM</span>
                <h2 className="site-title site-title-big">
                  Our Awesome Creative Best Team Members
                </h2>
              </header>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="section-subtitle">
                Meet our talented team of professionals dedicated to delivering
                exceptional web solutions. With a passion for innovation and a
                commitment to excellence, we work collaboratively to create
                impactful and user-centric websites. Discover the expertise and
                creativity behind our success and learn how we can help bring
                your vision to life.
              </div>

              <span className="icon-shape"></span>
            </div>
          </div>

          <div className="team-panel">
            {agencyExpandableImages &&
              agencyExpandableImages.map(
                ({ image, isExpanded, content, links, name }, index) => {
                  return (
                    <ExpandableImage
                      key={`expandableImages${index}`}
                      name={name}
                      image={image}
                      isExpanded={isExpanded}
                      content={content}
                      links={links}
                    />
                  )
                }
              )}
          </div>
        </div>
      </div>
    </TeamStyle>
  )
}

export default Team
