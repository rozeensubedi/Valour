import React from "react"
import AboutStyle from "./about.style"
import AboutImg from "../../../common/assets/images/crypto/about/about-image.webp"
import { FaSquare } from "react-icons/fa"
import ShapeRight from "../shape-right/shape-right"
import { Link } from "gatsby"

function About({ aboutItems, aboutImage }) {
  return (
    <AboutStyle>
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-md-12 column-sm-12 mb-md-40 mb-sm-40">
              <div className="about-image-content">
                <img
                  src={AboutImg}
                  alt="Cryptoland Theme Overview"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="column column-6 column-md-12 column-sm-12">
              <header className="section-header">
                <span className="sub-title">About us</span>
                <h2 className="site-title site-title-big">
                  Cryptoland Theme is the best for your ICO
                </h2>
                <div className="section-subtitle">
                  Cryptocash champions financial freedom, empowering global
                  participation in Bitcoin's decentralized, permissionless
                  network against marginalization.
                </div>
              </header>
              <div className="about-feature-list mb-30">
                <ul>
                  {aboutItems &&
                    aboutItems.map((item, index) => {
                      return (
                        <li>
                          <FaSquare
                            size={15}
                            color="var(--site-primary-color)"
                            aria-hidden="true"
                          />
                          {item}{" "}
                        </li>
                      )
                    })}
                </ul>
              </div>
              <Link to="/" className="button button-rounded-small">
                let's start
              </Link>
            </div>
          </div>
        </div>
        <ShapeRight />
      </div>
    </AboutStyle>
  )
}

export default About
