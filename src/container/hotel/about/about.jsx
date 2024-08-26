import React from "react"
import AboutStyle from "./about.style"
import AboutImgOne from "../../../common/assets/images/hotel/about/about-image-one.webp"
import AboutImgTwo from "../../../common/assets/images/hotel/about/about-image-two.webp"
import { Link } from "gatsby"

function About() {
  return (
    <AboutStyle>
      <div className="site-section site-about-section">
        <div className="wrapper-fluid">
          <div className="column-row">
            <div className="column column-3 column-sm-12 mb-sm-50">
              <div className="about-image about-left-image">
                <img
                  src={AboutImgOne}
                  alt="About section image"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="column column-6 column-sm-12 mb-sm-30">
              <header className="section-header section-header-center">
                <div className="line-quote" aria-hidden="true"></div>
                <h2 className="site-title site-title-big text-color">
                  YOUR COMFORT IS OUR PRIORITY
                </h2>
                <div className="section-subtitle mb-40">
                At our resort, every detail is designed with your relaxation in mind. Whether you're here to unwind or explore, we ensure a stay that's both luxurious and memorable. Immerse yourself in comfort, and let us take care of the rest.

                </div>
                <Link to="/" className="button button-transparent button-outline">
                Discover More
                </Link>
              </header>
            </div>
            <div className="column column-3 column-sm-12">
              <div className="about-image about-right-image">
                <img src={AboutImgTwo} alt="About section" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AboutStyle>
  )
}

export default About
