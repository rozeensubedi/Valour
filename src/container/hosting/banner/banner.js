import React from "react"
import { BannerStyle } from "./banner.style"
import bannerImage from "../../../common/assets/images/hosting/banner/banner-image.webp"
import BannerFeatureItem from "./banner-feature-item"

function Banner({bannerFeatureItems}) {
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
                <button aria-label="Choose A Plan">Choose A Plan</button>
                <button aria-label="Get More Power">Get More Power</button>
              </div>
              <div className="banner-featured">
                {bannerFeatureItems.map(({bannerSpan, bannerTitle}, index)=>{
                 return <BannerFeatureItem
                 key={`bannerFeatures${index}`}
                itemClass="banner-featured-one"
                bannerSpan={bannerSpan}
                bannerTitleClass="site-title site-title-normal"
                bannerTitle={bannerTitle}
                />
                })} 
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <img src={bannerImage} alt="Banner Image "loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </BannerStyle>
  )
}

export default Banner
