import React from "react"
import AboutStyle from "./about.style"
import AboutImgOne from "../../../common/assets/images/travel/about/about-image-one.webp"
import AboutImgTwo from "../../../common/assets/images/travel/about/about-image-two.webp"
import AboutIconOne from "../../../common/assets/images/travel/about/about-icon-one.webp"
import AboutIconTwo from "../../../common/assets/images/travel/about/about-icon-two.webp"
import AboutIcon from "../../../common/assets/images/travel/about/about-icon-three.webp"

function About() {
  return (
    <AboutStyle>
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-md-12 column-sm-12 mb-md-50 mb-sm-50">
              <div className="about-left-content">
                <div className="about-image about-image-one">
                  <img src={AboutImgOne} alt="About image" />
                </div>
                <div className="about-image about-image-second">
                  <span className="shape-icon">
                    <img src={AboutIcon} alt="About image" />
                  </span>
                  <img src={AboutImgTwo} alt="About image" />
                </div>
              </div>
            </div>
            <div className="column column-6 column-md-12 column-sm-12">
              <div className="about-right-content">
                <span className="sub-title">About our company</span>
                <h3 className="site-title site-title-big mb-50">
                  Experience the World with Our Company
                </h3>
                <div className="features-content-detail mb-30">
                  <div className="column-row mb-20">
                    <div className="column column-3 column-md-2 column-xs-12 mb-xs-10">
                      <div className="features-image">
                        <img src={AboutIconOne} alt="About icon image" />
                      </div>
                    </div>
                    <div className="column column-9 column-md-10 column-xs-12">
                      <div className="features-details">
                        <h4 className="site-title site-title-medium">
                          Best of Hotel
                        </h4>
                        <p>
                          We don’t just work with concrete and steel. We work We
                          are Approachable, with even our highest
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="column-row">
                    <div className="column column-3 column-md-2 column-xs-12 mb-xs-10">
                      <div className="features-image">
                        <img src={AboutIconTwo} alt="About icon image" />
                      </div>
                    </div>
                    <div className="column column-9 column-md-10 column-xs-12">
                      <div className="features-details">
                        <h4 className="site-title site-title-medium">
                          Friendly price
                        </h4>
                        <p>
                          We don’t just work with concrete and steel. We work We
                          are Approachable, with even our highest
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <a className="site-button" href="">
                  {" "}
                  Find out more
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AboutStyle>
  )
}

export default About
