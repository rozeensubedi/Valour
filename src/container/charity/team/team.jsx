import React from "react"
import TeamStyle from "./team.style"
import TeamItem from "./team-item/team-item"

function Team({ teamList }) {
  return (
    <TeamStyle id="team">
      <div className="site-section site-team-section">
        <div className="wrapper">
          <div className="site-header text-center mb-50">
            <span className="sub-title">Our Expert Team</span>
            <h2 className="site-title site-title-large">
              Meet The Team Member
            </h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse hendrerit turpis dui, eget ultricies. Morbi id tempus
              nisi, a varius enim egetaugue neque.
            </p>
          </div>
          <div className="column-row">
            {teamList &&
              teamList.map(({ name, designation, image, socialLinks }, index) => {
                return (
                  <div
                    key={name + index} // Ensure unique key if `name` alone might not be unique
                    className="column column-4 column-sm-6 column-xs-12 mb-sm-30"
                  >
                    {" "}
                    <TeamItem
                      name={name}
                      designation={designation}
                      image={image}
                      socialLinks={socialLinks}
                    />
                  </div>
                )
              })}
          </div>
        </div>
      </div>
    </TeamStyle>
  )
}

export default Team
