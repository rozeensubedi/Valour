import React from "react"
import aboutImgOne from "../../../common/assets/images/hosting/about/about-image-one.jpg"
import aboutImgTwo from "../../../common/assets/images/hosting/about/about-image-two.jpg"
import aboutImgThree from "../../../common/assets/images/hosting/about/guarantee-icon.png"
import aboutImgFour from "../../../common/assets/images/hosting/about/service-icon.png"
import aboutImgFive from "../../../common/assets/images/hosting/about/support-icon.png"
import AboutStyle from "./about.style"

function About() {
  return (
    <AboutStyle>
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6">
              <div className="about-left-content">
                <div className="about-image about-image-one">
                  <img src={aboutImgOne} alt="About Section Image"></img>
                </div>
                <div className="about-image about-image-two">
                  <img src={aboutImgTwo} alt="About Section Image"></img>
                </div>
              </div>
            </div>
            <div className="column column-6">
              <div className="about-right-content">
                <span className="sub-title">ABOUT US OUR COMPANY</span>
                <h3 className="site-title site-title-big">
                  We Want to Give You The Best Service
                </h3>
                <p>
                  We are 100+ professional software engineers with more than 10
                  years of experience in delivering superior products Believe it
                  because you've seen it. Here are real numbers
                </p>
                <div className="about-feature-list">
                  <div className="about-feature-details">
                    <div className="featured-icons">
                      <img src={aboutImgThree} alt="About Section Image"></img>
                    </div>
                    <div className="featured-info">
                      <h4 className="site-title site-title-small">
                        Guaranteed Results
                      </h4>
                      <p>
                        Si massa morbi primis volutpat elementum potenti sapien
                        egestas porttitor hendrerit nec torquent
                      </p>
                    </div>
                  </div>
                  <div className="about-feature-details">
                    <div className="featured-icons">
                      <img src={aboutImgFour} alt="About Section Image"></img>
                    </div>
                    <div className="featured-info">
                      <h4 className="site-title site-title-small">
                        Quality Services
                      </h4>
                      <p>
                        Si massa morbi primis volutpat elementum potenti sapien
                        egestas porttitor hendrerit nec torquent
                      </p>
                    </div>
                  </div>
                  <div className="about-feature-details">
                    <div className="featured-icons">
                      <img src={aboutImgFive} alt="About Section Image"></img>
                    </div>
                    <div className="featured-info">
                      <h4 className="site-title site-title-small">
                        Full Support
                      </h4>
                      <p>
                        Si massa morbi primis volutpat elementum potenti sapien
                        egestas porttitor hendrerit nec torquent
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AboutStyle>
  )
}

export default About
