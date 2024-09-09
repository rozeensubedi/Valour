import React, { useState } from "react"
import AboutStyle from "./about.style"
import AboutImgOne from "../../../common/assets/images/charity/about/about-image-one.webp"
import AboutImgTwo from "../../../common/assets/images/charity/about/about-image-two.webp"
import { GiReceiveMoney } from "react-icons/gi"
import { FaHandHoldingHeart } from "react-icons/fa6"
import { FaRegCheckCircle, FaPlay } from "react-icons/fa"
import AboutShapeOne from "../../../common/assets/images/charity/about/about-shape-one.webp"
import AboutShapeTwo from "../../../common/assets/images/charity/about/about-shape-two.webp"
import { Link } from "gatsby"
import VideoModal from "../../agency/testimonial/video-modal/video-modal"
import { IoPlayCircle } from "react-icons/io5"
import { RxCross1 } from "react-icons/rx"

function About() {
  const [showVideo, setShowVideo] = useState(false)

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
                  <button
                    className="button-small"
                    aria-label="Play video about our mission"
                    onClick={()=>{
                      setShowVideo(true);
                    }}
                  >
                    <FaPlay size={20} />
                  </button>
                  Watch Our Story!
                  {showVideo && (
                    <div className="modal-video">
                      <div className="modal-video-inner">
                        <div className="modal-video-wrapper">
                          <button
                            aria-label="Close Video"
                            onClick={()=>{
                              setShowVideo(false);
                            }}
                            className="close-video button-medium"
                          >
                            <RxCross1 size={20}/>
                          </button>
                          <iframe
                            title="Vimeo Link"
                            width="460"
                            height="230"
                            src="https://www.youtube.com/embed/XKiufX6n1uQ?si=L8De3ihgeRulGg3D"
                            frameBorder="0"
                            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            tabIndex="-1"
                          ></iframe>{" "}
                        </div>
                      </div>
                    </div>
                  )}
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
                  Changing Lives Through Compassion and Action.
                </h2>
                <div className="section-subtitle">
                  Our mission is to uplift communities by providing essential
                  resources and support. Through dedicated action, we strive to
                  bring lasting positive change to those in need.
                </div>
              </header>
              <div className="about-featured-detail">
                <ul>
                  <li>
                    <span className="featured-icons">
                      <GiReceiveMoney size={30} />
                    </span>
                    <span className="featured-title">Financial Stability</span>
                  </li>
                  <li>
                    <span className="featured-icons">
                      <FaHandHoldingHeart size={30} />
                    </span>
                    <span className="featured-title">Healthcare Support</span>
                  </li>
                  <li>
                    <span className="featured-tick-icons">
                      <FaRegCheckCircle
                        size={18}
                        color="var(--site-primary-color)"
                      />
                    </span>
                    <span className="featured-sub-title">
                      Every donation changes a life.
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
                      We appreciate every contribution, large or small.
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
                      We assist businesses in creating effective social
                      responsibility initiatives.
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
                      Successfully funded numerous projects for those in need.
                    </span>
                  </li>
                </ul>
              </div>
              <Link to="/" className="button button-rounded-medium">
                Learn more
              </Link>
            </div>
            {/*  */}
          </div>
        </div>
      </div>
    </AboutStyle>
  )
}

export default About
