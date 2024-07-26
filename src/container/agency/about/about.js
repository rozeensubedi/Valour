import React, { memo } from "react"
import aboutImageOne from "../../../common/assets/images/agency/about-us/about-image-one.webp"
import aboutImageTwo from "../../../common/assets/images/agency/about-us/about-image-two.webp"
import { AboutStyle } from "./about.style"
import { Link } from "gatsby"

const About = memo(() => {
  return (
    <div id="about" className="site-section site-about-section">
      <AboutStyle>
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-50">
              <span className="sub-title">What is our story</span>
              <h2 className="site-title site-title-large mb-20">
                Meet Dash & Andri
              </h2>
              <p className="mb-20">
                Our core members created this place for Designers, Developers,
                Product Owners, Marketing Managers, Startupers, Freelancers and
                really for everyone who appreciates fine designs and
                well-crafted sites. We want to inspire and support you in the
                process of creating your own unique website projects.
              </p>
              <Link to="/" className="button">Read Our Story</Link>
            </div>

            <div className="column column-6 column-sm-12">
              <div className="about-section-image">
                <div className="about-image about-image-one">
                  <img
                    src={aboutImageOne}
                    alt="about-us-img"
                    loading="lazy"
                  ></img>
                </div>
                <div className="about-image about-image-two">
                  <img
                    src={aboutImageTwo}
                    alt="about-us-img"
                    loading="lazy"
                  ></img>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AboutStyle>
    </div>
  )
})

export default About
