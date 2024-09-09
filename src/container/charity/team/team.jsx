import React from "react"
import TeamStyle from "./team.style"
import TeamItem from "./team-item/team-item"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function Team() {
  const data = useStaticQuery(graphql`
    query CharityTeam {
      allCharityJson {
        edges {
          node {
            charityTeamList {
              designation
              name
              socialLinks {
                link
                text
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
  const { charityTeamList } = data.allCharityJson.edges[0].node

  return (
    <TeamStyle id="team">
      <div className="site-section section-spacing-small site-team-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Our Expert Team</span>
            <h2 className="site-title site-title-big">Meet The Team Member</h2>
            <div className="section-subtitle">
              Get to know the passionate individuals behind our mission. Our
              dedicated team works tirelessly to bring positive change to
              communities, driven by compassion and a shared commitment to
              making a difference.
            </div>
          </header>
          <div className="column-row">
            {charityTeamList &&
              charityTeamList.map(
                ({ name, designation, image, socialLinks }, index) => {
                  const newImage = getImage(image.childImageSharp)

                  return (
                    <div
                      key={name + index} // Ensure unique key if `name` alone might not be unique
                      className="column column-4 column-md-6 column-sm-6 column-xs-12 mb-md-30 mb-sm-30"
                    >
                      <TeamItem
                        name={name}
                        designation={designation}
                        image={newImage}
                        socialLinks={socialLinks}
                      />
                    </div>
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
