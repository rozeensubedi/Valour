import React from "react"
import AboutStyle from "./about.style"
import AboutImgOne from "../../../common/assets/images/charity/about/about-image-one.webp"
import AboutImgTwo from "../../../common/assets/images/charity/about/about-image-two.webp"
import { GiReceiveMoney } from "react-icons/gi"
import { FaHandHoldingHeart } from "react-icons/fa6"
import { FaRegCheckCircle, FaPlay } from "react-icons/fa"
import AboutShapeOne from "../../../common/assets/images/charity/about/about-shape-one.webp"
import AboutShapeTwo from "../../../common/assets/images/charity/about/about-shape-two.webp"
import { Link } from "gatsby"

function About() {
  return (
    <AboutStyle id="about-us">
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-md-12 column-sm-12">
              <div className="about-image-one">
                <img
                  src={AboutImgOne}
                  alt="Our mission to support those in need"
                  loading="lazy"
                />{" "}
              </div>
              <div className="about-image-two">
                <img
                  src={AboutImgTwo}
                  alt="Volunteers working together"
                  loading="lazy"
                />{" "}
                <div className="about-video-detail">
                  <a href="#" aria-label="Play video about our mission">
                    <FaPlay size={25} />
                  </a>
                  Always Support Us!
                </div>
              </div>
              <div className="about-shape-one">
                <img
                  src={AboutShapeOne}
                  alt="Decorative shape"
                  loading="lazy"
                />{" "}
              </div>
              <div className="about-shape-two">
                <img
                  src={AboutShapeTwo}
                  alt="Decorative shape"
                  loading="lazy"
                />{" "}
              </div>
            </div>
            <div className="column column-6 column-md-12 column-sm-12">
              <header className="section-header">
                <span className="sub-title">About us</span>
                <h2 className="site-title site-title-big">
                  We Believe This Lifes About Give For Poor People.
                </h2>
                <div className="section-subtitle">
                  Poor address a range of simply application and infrastructure
                  this of passages of available, but the majority have suffered
                  poor alteration in some form.
                </div>
              </header>
              <div className="about-featured-detail">
                <ul>
                  <li>
                    <span className="featured-icons">
                      <GiReceiveMoney size={30} />
                    </span>
                    <span className="featured-title">Treatment Help</span>
                  </li>
                  <li>
                    <span className="featured-icons">
                      <FaHandHoldingHeart size={30} />
                    </span>
                    <span className="featured-title">Treatment Help</span>
                  </li>
                  <li>
                    <span className="featured-tick-icons">
                      <FaRegCheckCircle
                        size={18}
                        color="var(--site-primary-color)"
                      />
                    </span>
                    <span className="featured-sub-title">
                      No matter what you you have.
                    </span>
                  </li>
                  <li>
                    <span className="featured-tick-icons">
                      <FaRegCheckCircle
                        size={18}
                        color="var(--site-primary-color)"
                      />
                    </span>
                    <span className="featured-sub-title">
                      No matter what you you have.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="about-border"></div>
              <div className="about-featured-bottom mb-30">
                <ul>
                  <li>
                    <span className="featured-tick-icons">
                      <FaRegCheckCircle
                        size={18}
                        color="var(--site-primary-color)"
                      />
                    </span>
                    <span className="featured-sub-title">
                      We help companies develop powerful corporate social
                      Responsibility,
                    </span>
                  </li>
                  <li>
                    <span className="featured-tick-icons">
                      <FaRegCheckCircle
                        size={18}
                        color="var(--site-primary-color)"
                      />
                    </span>
                    <span className="featured-sub-title">
                      Helped fund 3,265 Project powerful corporate poor.
                    </span>
                  </li>
                </ul>
              </div>
              <Link to="/" className="button button-rounded-medium">
               Learn more
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AboutStyle>
  )
}

export default About
