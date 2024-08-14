import React from "react"
import TeamStyle from "./team.style"
import TeamOne from "../../../common/assets/images/crypto/team/team-image-one.webp"
import { FaStar, FaFacebookF } from "react-icons/fa"
import TeamItem from "./team-item/team-item"

function Team() {
  return (
    <TeamStyle>
      <div className="site-section site-team-section">
        <div className="wrapper">
          <header className="site-header text-center mb-50">
            <span className="sub-title">Team Member</span>
            <h2 className="site-title site-title-big">Our Dedicated Team</h2>
            <p>Always ready our team to help you</p>
          </header>
          <div className="team-section-content">
            <div className="column-row">
              <div className="column column-3 column-md-6 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
                <TeamItem
                image={TeamOne}
                name={"Yuvhen Oleksiy"}
                designation="Blockchain Architect"
                rating="5.0"
                socailLinks={<FaFacebookF/>}
                />
               
              </div>
              <div className="column column-3 column-md-6 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
              <TeamItem
                image={TeamOne}
                name={"Yuvhen Oleksiy"}
                designation="Blockchain Architect"
                rating="5.0"
                socailLinks={<FaFacebookF/>}
                />
              </div>
              <div className="column column-3 column-md-6 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
              <TeamItem
                image={TeamOne}
                name={"Yuvhen Oleksiy"}
                designation="Blockchain Architect"
                rating="5.0"
                socailLinks={<FaFacebookF/>}
                />
              </div>
              <div className="column column-3 column-md-6 column-sm-6 column-xs-12">
              <TeamItem
                image={TeamOne}
                name={"Yuvhen Oleksiy"}
                designation="Blockchain Architect"
                rating="5.0"
                socailLinks={<FaFacebookF/>}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </TeamStyle>
  )
}

export default Team
