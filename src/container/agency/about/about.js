import React, { memo } from "react"
import PlaceholderPortrait from "../../../common/assets/images/placeholder-portrait.webp"
import PlaceholderSquare from "../../../common/assets/images/placeholder-square.webp"
import { AboutStyle } from "./about.style"
import { Link } from "gatsby"
const About = memo(() => {
  return (
    <AboutStyle>
      <div id="about" className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-md-12 column-sm-12 mb-md-50 mb-sm-50">
              <header className="section-header">
                <span className="sub-title">What is our story</span>
                <h2 className="site-title site-title-large">
                  Crafting Digital Excellence
                </h2>
                <div className="section-subtitle">
                  We transform ideas into impactful digital experiences.
                </div>
              </header>

              <Link
                to="/"
                className="button button-big button-outline button-rounded-big"
              >
                Discover More
              </Link>
            </div>
            <div className="column column-6 column-md-12 column-sm-12">
              <div className="about-section-image">
                <div className="about-image about-image-one">
                  <img
                    src={PlaceholderPortrait}
                    alt="about-us-img"
                    loading="lazy"
                  ></img>
                </div>
                <div className="about-image about-image-two">
                  <img
                    src={PlaceholderSquare}
                    alt="about-us-img"
                    loading="lazy"
                  ></img>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AboutStyle>
  )
})
export default About
