import React from "react"
import TeamSectionWrapper from "./team.style"
import TeamCard from "./team-card"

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
            <TeamCard />
            <TeamCard />
            <TeamCard />
            <TeamCard />
          </div>
        </div>
      </div>
    </TeamSectionWrapper>
  )
}

export default TeamSection
