import React from "react"
import { BannerStyle } from "./banner.style"
import bannerImage from "../../../common/assets/images/hosting/banner/banner-image.png"
import BannerFeatureItem from "./banner-feature-item"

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
                <BannerFeatureItem
                itemClass="banner-featured-one"
                bannerSpan="1M+"
                bannerTitleClass="site-title site-title-normal"
                bannerTitle="Active Website"
                />
                <BannerFeatureItem
                itemClass="banner-featured-two"
                bannerSpan="500K"
                bannerTitleClass="site-title site-title-normal"
                bannerTitle="Worldwide Website"
                />
                <BannerFeatureItem
                itemClass="banner-featured-three"
                bannerSpan="48+"
                bannerTitleClass="site-title site-title-normal"
                bannerTitle="Web Apps"
                />
               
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
