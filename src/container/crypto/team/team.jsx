import React from "react"
import TeamStyle from "./team.style"
import TeamOne from "../../../common/assets/images/crypto/team/team-image-one.webp"
import { FaStar, FaFacebookF } from "react-icons/fa"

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
                <div className="team-content-detail text-center">
                  <div className="team-image-content">
                    <img src={TeamOne} alt="Team Memeber" />
                  </div>
                  <div className="team-content-info">
                    <h3 class="site-title site-title-small mb-10">
                      Yuvhen Oleksiy
                    </h3>
                    <span>Blockchain Architect</span>
                  </div>
                  <div className="team-social-icons">
                    <div className="social-left">
                      <span>
                        <FaFacebookF />
                      </span>
                      <span>
                        <FaFacebookF />
                      </span>
                    </div>
                    <span className="social-trigger">+</span>
                    <div className="social-right">
                      <span>
                        <FaFacebookF />
                      </span>
                      <span>
                        <FaFacebookF />
                      </span>
                    </div>
                  </div>
                  <div className="team-rating">
                    <FaStar color="var(--site-primary-color)" />
                    <span>5.0</span>
                  </div>
                </div>
              </div>
              <div className="column column-3 column-md-6 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
                <div className="team-content-detail text-center">
                  <div className="team-image-content">
                    <img src={TeamOne} alt="Team Memeber" />
                  </div>
                  <div className="team-content-info">
                    <h3 class="site-title site-title-small mb-10">
                      Yuvhen Oleksiy
                    </h3>
                    <span>Blockchain Architect</span>
                  </div>
                  <div className="team-social-icons">
                    <div className="social-left">
                      <span>
                        <FaFacebookF />
                      </span>
                      <span>
                        <FaFacebookF />
                      </span>
                    </div>
                    <span className="social-trigger">+</span>
                    <div className="social-right">
                      <span>
                        <FaFacebookF />
                      </span>
                      <span>
                        <FaFacebookF />
                      </span>
                    </div>
                  </div>
                  <div className="team-rating">
                    <FaStar color="var(--site-primary-color)" />
                    <span>5.0</span>
                  </div>
                </div>
              </div>
              <div className="column column-3 column-md-6 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
                <div className="team-content-detail text-center">
                  <div className="team-image-content">
                    <img src={TeamOne} alt="Team Memeber" />
                  </div>
                  <div className="team-content-info">
                    <h3 class="site-title site-title-small mb-10">
                      Yuvhen Oleksiy
                    </h3>
                    <span>Blockchain Architect</span>
                  </div>
                  <div className="team-social-icons">
                    <div className="social-left">
                      <span>
                        <FaFacebookF />
                      </span>
                      <span>
                        <FaFacebookF />
                      </span>
                    </div>
                    <span className="social-trigger">+</span>
                    <div className="social-right">
                      <span>
                        <FaFacebookF />
                      </span>
                      <span>
                        <FaFacebookF />
                      </span>
                    </div>
                  </div>
                  <div className="team-rating">
                    <FaStar color="var(--site-primary-color)" />
                    <span>5.0</span>
                  </div>
                </div>
              </div>
              <div className="column column-3 column-md-6 column-sm-6 column-xs-12">
                <div className="team-content-detail text-center">
                  <div className="team-image-content">
                    <img src={TeamOne} alt="Team Memeber" />
                  </div>
                  <div className="team-content-info">
                    <h3 class="site-title site-title-small mb-10">
                      Yuvhen Oleksiy
                    </h3>
                    <span>Blockchain Architect</span>
                  </div>
                  <div className="team-social-icons">
                    <div className="social-left">
                      <span>
                        <FaFacebookF />
                      </span>
                      <span>
                        <FaFacebookF />
                      </span>
                    </div>
                    <span className="social-trigger">+</span>
                    <div className="social-right">
                      <span>
                        <FaFacebookF />
                      </span>
                      <span>
                        <FaFacebookF />
                      </span>
                    </div>
                  </div>
                  <div className="team-rating">
                    <FaStar color="var(--site-primary-color)" />
                    <span>5.0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </TeamStyle>
  )
}

export default Team
