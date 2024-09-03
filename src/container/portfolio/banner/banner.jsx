import React from "react"
import BannerStyle from "./banner.style"
import BannerImg from "../../../common/assets/images/portfolio/banner/banner-image-one.webp"
import { PiDownloadSimple } from "react-icons/pi"
import { FaFacebookF, FaLinkedinIn, FaDribbble, FaGithub } from "react-icons/fa6"

import { Link } from "gatsby"

function Banner() {
  return (
    <BannerStyle>
      <div className="site-section site-banner-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-50">
              <header className="section-header">
                <div className="banner-sub-title">I am Thomas</div>
                <h2 className="site-title site-title-large">
                  Web Developer + UX Designer
                </h2>
                <div className="section-subtitle">
                  I break down complex user experience problems to create
                  integrity focussed solutions that connect billions of people
                </div>
              </header>
              <div className="banner-icons">
                <ul>
                  <li>
                    <Link to="/" className="button button-rounded-big">
                      Download CV
                      <PiDownloadSimple size={18} />
                    </Link>
                  </li>
                  <li>
                    <Link to="/" className="social-icons">
                      <FaFacebookF />
                    </Link>
                  </li>
                  <li>
                    <Link to="/" className="social-icons">
                      <FaLinkedinIn />
                    </Link>
                  </li>
                  <li>
                    <Link to="/" className="social-icons">
                      <FaDribbble />
                    </Link>
                  </li>
                  <li>
                    <Link to="/" className="social-icons">
                      <FaGithub />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="banner-content-image">
                <img src={BannerImg} alt="Banner Image" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </BannerStyle>
  )
}

export default Banner
