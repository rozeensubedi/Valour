import React from "react"
import AboutStyle from "./about.style"
import AboutImgOne from "../../../common/assets/images/travel/about/about-image-one.webp"
import AboutImgTwo from "../../../common/assets/images/travel/about/about-image-two.webp"
import AboutIcon from "../../../common/assets/images/travel/about/about-icon-three.webp"
import AboutItem from "./about-item/about-item"

function About({ aboutItems }) {
  return (
    <AboutStyle id="about" aria-label="About Our Company"> 
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-md-12 column-sm-12 mb-md-50 mb-sm-50">
              <div className="about-left-content">
                <div className="about-image about-image-one">
                  <img src={AboutImgOne} alt="About image"  height={"100%"} width={"100%"}/>
                </div>
                <div className="about-image about-image-second">
                  <span className="shape-icon">
                    <img src={AboutIcon} alt="About image"  height={"100%"} width={"100%"}/>
                  </span>
                  <img src={AboutImgTwo} alt="About image" height={"100%"} width={"100%"} />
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
                  {aboutItems &&
                    aboutItems.map(({ image, title, content }, index) => {
                      return (
                        <AboutItem
                          key={`${title}- ${index}`}
                          image={image}
                          title={title}
                          content={content}
                        />
                      )
                    })}
                </div>
                <a className="site-button" href="#more-info" aria-label="Find out more about our company">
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
