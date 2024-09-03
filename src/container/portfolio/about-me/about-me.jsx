import React from "react"
import AboutMeStyle from "./about-me.style"
import { MdArrowOutward } from "react-icons/md"
import IntroImage from "../../../common/assets/images/portfolio/about/about-image.webp"
import { Link } from "gatsby"

function AboutMe() {
  return (
    <AboutMeStyle>
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-30">
              <div className="about-content-image">
                <img src={IntroImage} alt="About image" />
                <div className="experince-year-detail">
                  <span className="experince-year-number">14+</span>
                  <span className="experince-year-title">
                    Years of experience
                  </span>
                </div>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <header className="section-header">
                <span className="sub-title">Hello I'm</span>
                <h2 className="site-title site-title-big">
                  Mark Henry, Product Designer
                </h2>
                <div className="section-subtitle">
                  That is where I come in. A lover of words, a wrangler of copy.
                  Here to create copy that not only reflects who you are and
                  what you stand for, but words that truly land with those that
                  read them, calling your audience in and making them .
                </div>
              </header>
              <ul className="about-feature-list mb-40">
                <li>
                  <span className="about-number">08</span>
                  <span className="about-title">Award winner</span>
                </li>
                <li>
                  <span className="about-number">1.2k</span>
                  <span className="about-title">Worldwide client</span>
                </li>
                <li>
                  <span className="about-number">3.5k</span>
                  <span className="about-title">Job done successfully</span>
                </li>
              </ul>
              <Link to="/" className="button button-big button-rounded-medium">
                Download My Resume
                <MdArrowOutward size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AboutMeStyle>
  )
}

export default AboutMe
