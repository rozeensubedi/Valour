import React from "react"
import aboutImgOne from "../../../common/assets/images/hosting/about/about-image-one.jpg"
import AboutStyle from "./about.style"

function About() {
  return (
    <AboutStyle>
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6">
              <img src={aboutImgOne} alt="About Section Image"></img>
            </div>
            <div className="column column-6"></div>
          </div>
        </div>
      </div>
    </AboutStyle>
  )
}

export default About
