import React from "react"
import TeamSectionWrapper from "./team.style"
import TeamCard from "./team-card"

function TeamSection() {
  return (
    <TeamSectionWrapper>
      <div className="wrapper">
        <h5 className="team-semi-title">OUR PROFESSIONAL TEAM</h5>
        <h2 className="team-title">Meet the team behind the <br/> agency success</h2>
        <div className="column-row card-containers">
         <TeamCard/>
         <TeamCard/>
         <TeamCard/>
         <TeamCard/>
        </div>
      </div>
    </TeamSectionWrapper>
  )
}

export default TeamSection
