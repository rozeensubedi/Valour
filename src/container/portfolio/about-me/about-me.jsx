import React from "react"
import AboutMeStyle from "./about-me.style"
import { MdArrowOutward } from "react-icons/md"
import IntroImage from "../../../common/assets/images/portfolio/intro/intro-profile.jpg";

function AboutMe() {
  return (
    <AboutMeStyle>
      <div className="site-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6">
                <div className="about-me-image-section">
                  <img className="about-me-image" src={IntroImage}/>
                    <div className="about-me-image-absolute">
                    <span className="number-wrapper">12+</span>
                    <span className="about-me-image-absolute-text">Years of <br/> experience</span>
                    </div>
                </div>
            </div>
            <div className="column column-6">
              <span className="semi-title">Hello I'm</span>
              <h3 className="site-title site-title-big">
                Mark Henry, Product Designer
              </h3>
              <p className="about-me-content">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Porro
                deleniti maiores corporis sed, blanditiis corrupti! Eveniet
                neque odio dolores autem quaerat cupiditate quae modi fuga ex
                iusto, delectus tempora accusamus.
              </p>
              <div className="column-row mb-30">
                <div className="column column-4">
                  <span className="number-wrapper">08</span>
                  <span className="text">Award winner</span>
                </div>
                <div className="column column-4">
                  <span className="number-wrapper">1.2k</span>
                  <span className="text">Worldwide client</span>
                </div>
                <div className="column column-4">
                  <span className="number-wrapper">3.5k</span>
                  <span className="text">Job done successfully</span>
                </div>
              </div>
              <button className="download-resume">
                <span>Download My Resume</span>
                <MdArrowOutward size={30} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </AboutMeStyle>
  )
}

export default AboutMe
