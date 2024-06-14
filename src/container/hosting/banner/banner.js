import React from 'react'
import { BannerStyle } from './banner.style'
import bannerImage from "../../../common/assets/images/hosting/banner/banner-image.png"

function Banner() {
  return (
    <BannerStyle>
      <div className="site-section site-banner-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12">
              <span className="sub-title">Fast WordPress Hosting</span>
              <h2 className="site-title site-title-big">
                Establish Your Business Presence On The Internet.
              </h2>
              <p>
                Experience lightning-fast speeds, unparalleled uptime, and
                exceptional support with GoHost. Join thousands of satisfied
                customers today!
              </p>
              <div className="banner-button">
                <button>Choose A Plan</button>
                <button>Get More Power</button>
              </div>
              <div className="banner-featured">
                <div className="banner-featured-one">
                  <span>1M+</span>
                  <h3 className="site-title site-title-normal">
                    Active Website
                  </h3>
                </div>
                <div className="banner-featured-two">
                  <span>500K</span>
                  <h3 className="site-title site-title-normal">
                    Worldwide Server
                  </h3>
                </div>
                <div className="banner-featured-three">
                  <span>48+</span>
                  <h3 className="site-title site-title-normal">Web Apps</h3>
                </div>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <img src={bannerImage} alt="Banner Image "></img>
            </div>
          </div>
        </div>
      </div>
    </BannerStyle>
  )
}

export default Banner