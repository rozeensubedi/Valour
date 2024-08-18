import React from 'react'
import TeamStyle from './team.style'
import { FaShareAlt } from "react-icons/fa"
import TeamImgOne from "../../../common/assets/images/charity/team/team-image-one.webp"
import TeamImgTwo from "../../../common/assets/images/charity/team/team-image-two.webp"
import TeamImgThree from "../../../common/assets/images/charity/team/team-image-three.webp"

function Team() {
  return (
    <TeamStyle>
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
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="team-content-detail mb-20">
                <div className="team-detail-title">
                  <h3 className="site-title site-title-medium">Ethel Daley</h3>
                  <p>Founder</p>
                </div>
                <div className="team-social-share">
                  <span>
                    <FaShareAlt size={25} color="var(--site-alt-text-color)" />
                  </span>
                </div>
              </div>
              <div className="team-content-image">
                <img src={TeamImgOne} alt="Team image" />
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="team-content-detail mb-20">
                <div className="team-detail-title">
                  <h3 className="site-title site-title-medium">Ethel Daley</h3>
                  <p>Founder</p>
                </div>
                <div className="team-social-share">
                  <span>
                    <FaShareAlt size={25} color="var(--site-alt-text-color)" />
                  </span>
                </div>
              </div>
              <div className="team-content-image">
                <img src={TeamImgTwo} alt="Team image" />
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12">
              <div className="team-content-detail mb-20">
                <div className="team-detail-title">
                  <h3 className="site-title site-title-medium">Ethel Daley</h3>
                  <p>Founder</p>
                </div>
                <div className="team-social-share">
                  <span>
                    <FaShareAlt size={25} color="var(--site-alt-text-color)" />
                  </span>
                </div>
              </div>
              <div className="team-content-image">
                <img src={TeamImgThree} alt="Team image" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </TeamStyle>
  )
}

export default Team