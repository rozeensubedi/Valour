import React from "react"
import TeamSectionWrapper from "./team.style"
import TeamCard from "./team-card"
import { IoShareSocialSharp } from "react-icons/io5"


function TeamSection() {
  return (
    <TeamSectionWrapper>
      <div className="site-section site-team-section">
        <div className="wrapper">
          <header className="section-header text-center mb-50">
            <span className="sub-title">OUR PROFESSIONAL TEAM</span>
            <h2 className="site-title site-title-big">
              Meet the team behind the <br /> agency success
            </h2>
          </header>
          <div className="column-row">
            <TeamCard
              itemClass="column column-3 column-md-6 column-sm-12"
              contentWrapperClass="team-section-content"
              imageWrapperClass="team-section-image"
              image={''}
              altImage="Our Team"
              detailWrapperClass="team-section-detail"
              infoWrapperClass="team-name-info"
              nameClass="site-title site-title-noraml"
              name="Mike hardson"
              designation="Senior Developer"
              iconWrapperClass="team-share-icon"
              sharePlaceholderIcon={<IoShareSocialSharp size={20} color="#fff" />}
              socialLinks={<>
            </>}
            />
            
          </div>
        </div>
      </div>
    </TeamSectionWrapper>
  )
}

export default TeamSection
