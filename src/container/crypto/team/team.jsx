import React from "react"
import TeamStyle from "./team.style"
import TeamOne from "../../../common/assets/images/crypto/team/team-1.jpg"
import { FaStar, FaFacebookF } from "react-icons/fa"

function Team() {
  return (
    <TeamStyle>
      <div className="site-section">
        <div className="wrapper">
          <h3 className="site-title site-title-big">Our Dedicated Team</h3>
          <p>Always ready our team to help you</p>
          <div className="team-containers-wrapper">
           <div className="column-row">
            <div className="column column-3 column-md-12 column-sm-12 mb-20">
            <div className="team-item">
              <img src={TeamOne} alt="Team Memeber" />
              <div className="content">
                <h4 class="site-title site-title-small mb-10">
                  Yuvhen Oleksiy
                </h4>
                <span className="content-paragraph mb-20">
                  Blockchain Architect
                </span>
              </div>
              <div className="social-section">
                <div className="social-left">
                  <span><FaFacebookF />
                  </span>
                  <span><FaFacebookF />
                  </span>
                </div>
                <span className="social-trigger">+</span>
                <div className="social-right">
                  <span><FaFacebookF />
                  </span>
                  <span><FaFacebookF />
                  </span>
                </div>
              </div>
              <div className="rating">
                <FaStar color="var(--site-primary-color)" />

                <span>5.0</span>
              </div>
            </div>
            </div>
            <div className="column column-3 column-md-12 column-sm-12 mb-20">
            <div className="team-item">
              <img src={TeamOne} alt="Team Memeber" />
              <div className="content">
                <h4 class="site-title site-title-small mb-10">
                  Yuvhen Oleksiy
                </h4>
                <span className="content-paragraph mb-20">
                  Blockchain Architect
                </span>
              </div>
              <div className="social-section">
                <div className="social-left">
                  <span><FaFacebookF />
                  </span>
                  <span><FaFacebookF />
                  </span>
                </div>
                <span className="social-trigger">+</span>
                <div className="social-right">
                  <span><FaFacebookF />
                  </span>
                  <span><FaFacebookF />
                  </span>
                </div>
              </div>
              <div className="rating">
                <FaStar color="var(--site-primary-color)" />

                <span>5.0</span>
              </div>
            </div>
            </div>
            <div className="column column-3 column-md-12 column-sm-12 mb-20">
            <div className="team-item">
              <img src={TeamOne} alt="Team Memeber" />
              <div className="content">
                <h4 class="site-title site-title-small mb-10">
                  Yuvhen Oleksiy
                </h4>
                <span className="content-paragraph mb-20">
                  Blockchain Architect
                </span>
              </div>
              <div className="social-section">
                <div className="social-left">
                  <span><FaFacebookF />
                  </span>
                  <span><FaFacebookF />
                  </span>
                </div>
                <span className="social-trigger">+</span>
                <div className="social-right">
                  <span><FaFacebookF />
                  </span>
                  <span><FaFacebookF />
                  </span>
                </div>
              </div>
              <div className="rating">
                <FaStar color="var(--site-primary-color)" />

                <span>5.0</span>
              </div>
              <div className="absolute-polygon">
                
              </div>
            </div>
            </div>
            <div className="column column-3 column-md-12 column-sm-12 mb-20">
            <div className="team-item">
              <img src={TeamOne} alt="Team Memeber" />
              <div className="content">
                <h4 class="site-title site-title-small mb-10">
                  Yuvhen Oleksiy
                </h4>
                <span className="content-paragraph mb-20">
                  Blockchain Architect
                </span>
              </div>
              <div className="social-section">
                <div className="social-left">
                  <span><FaFacebookF />
                  </span>
                  <span><FaFacebookF />
                  </span>
                </div>
                <span className="social-trigger">+</span>
                <div className="social-right">
                  <span><FaFacebookF />
                  </span>
                  <span><FaFacebookF />
                  </span>
                </div>
              </div>
              <div className="rating">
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
