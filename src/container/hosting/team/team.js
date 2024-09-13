import React from "react"
import TeamSectionWrapper from "./team.style"
import TeamCard from "./team-card/team-card"
import { IoShareSocialSharp } from "react-icons/io5"
import { graphql, useStaticQuery } from "gatsby"
function TeamSection({ teamList }) {
  const data = useStaticQuery(graphql`
    query hostingTeamQL {
      allHostingJson {
        edges {
          node {
            hostingTeam {
              altImage
              designation
              name
              socialLinks {
                link
                name
              }
              image {
                publicURL
              }
            }
          }
        }
      }
    }
  `)

  const {hostingTeam} = data.allHostingJson.edges[0].node;

  return (
    <TeamSectionWrapper className="site-section site-team-section">
      <div className="wrapper">
        <header className="section-header section-header-center">
          <span className="sub-title">Dedicated to Your Success</span>
          <h2 className="site-title site-title-big">Meet Our Team</h2>
          <div className="section-subtitle">
            Our expert team is committed to making your online experience
            smooth, successful, and stress-free.
          </div>
        </header>
      </div>
      <div className="wrapper">
        <div className="column-row column-row-collapse ">
          {hostingTeam && hostingTeam.map(
            (
              { image, altImage, name, designation, socialLinks, description },
              index
            ) => {
              return (
                <TeamCard
                  key={`teamList${index}`}
                  itemClass="column column-3 column-md-4 column-sm-6 column-xs-12"
                  contentWrapperClass="team-section-content"
                  imageWrapperClass="team-section-image"
                  image={image.publicURL}
                  altImage={altImage}
                  detailWrapperClass="team-section-detail"
                  infoWrapperClass="team-name-info"
                  nameClass="site-title site-title-medium"
                  name={name}
                  designation={designation}
                  description={description}
                  iconWrapperClass="team-share-icon"
                  sharePlaceholderIcon={
                    <IoShareSocialSharp size={20} color="#fff" />
                  }
                  socialLinks={socialLinks}
                />
              )
            }
          )}
        </div>
      </div>
    </TeamSectionWrapper>
  )
}

export default TeamSection
