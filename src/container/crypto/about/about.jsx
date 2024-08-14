import React from "react"
import AboutStyle from "./about.style"
import AboutImg from "../../../common/assets/images/crypto/about/about-image.webp"
import { FaSquare } from "react-icons/fa"

function About() {
  return (
    <AboutStyle>
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-md-12 column-sm-12 mb-md-40 mb-sm-40">
              <div className="about-image-content">
              <img src={AboutImg} alt="Cryptoland Theme Overview" loading="lazy" />
              </div>
            </div>
            <div className="column column-6 column-md-12 column-sm-12">
              <div className="about-content-detail">
                <span className="sub-title">About us</span>
                <h3 className="site-title site-title-big">
                  Cryptoland Theme is the best for your ICO
                </h3>
                <p>
                  Cryptocash is one of the most transformative technologies
                  since the invention of the Internet. Cryptocash stands firmly
                  in support of financial freedom and the liberty that Bitcoin
                  provides globally for anyone to voluntarily participate in a
                  permissionless and decentralized network. which empowers
                  people to not be marginalized by governments and financial
                  institutions. Bitcoin is freedom.
                </p>
                <div className="about-feature-list mb-30">
                  <ul>
                    <li>
                    <FaSquare size={8} color="var(--site-primary-color)" aria-hidden="true" />
                    Blockchain Strategy
                    </li>
                    <li>
                    <FaSquare size={8} color="var(--site-primary-color)" aria-hidden="true" />
                    Financial Services
                    </li>
                    <li>
                    <FaSquare size={8} color="var(--site-primary-color)" aria-hidden="true" />
                    ICO Progress
                    </li>
                    <li>
                    <FaSquare size={8} color="var(--site-primary-color)" aria-hidden="true" />
                    Blockchain Strategy
                    </li>
                    <li>
                    <FaSquare size={8} color="var(--site-primary-color)" aria-hidden="true" />
                    Financial Services
                    </li>
                    <li>
                    <FaSquare size={8} color="var(--site-primary-color)" aria-hidden="true" />
                    ICO Progress
                    </li>
                  </ul>
                </div>
                <a className="site-button" href="">
                  let's start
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
