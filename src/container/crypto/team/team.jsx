import React from "react"
import TeamStyle from "./team.style"
import TeamItem from "./team-item/team-item"

function Team({ teamList }) {
  return (
    <TeamStyle id="team">
      <div className="site-section site-team-section">
        <div className="wrapper">
          <header className="site-header text-center mb-50">
            <span className="sub-title">Team Member</span>
            <h2 className="site-title site-title-big">Our Dedicated Team</h2>
            <p>Always ready our team to help you</p>
          </header>
          <div className="team-section-content">
            <div className="column-row">
              {teamList &&
                teamList.map(
                  (
                    { image, name, designation, socialLinkOne, socialLinkTwo },
                    index
                  ) => {
                    return (
                      <div className="column column-3 column-md-6 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
                        <TeamItem
                          image={image}
                          name={name}
                          designation={designation}
                          rating="5.0"
                          socialLinkOne={socialLinkOne}
                          socialLinkTwo={socialLinkTwo}
                        />
                      </div>
                    )
                  }
                )}
            </div>
          </div>
        </div>
      </div>
    </TeamStyle>
  )
}

export default Team
