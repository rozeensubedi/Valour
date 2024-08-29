import React from "react"
import BannerStyle from "./banner.style"

function Banner() {
  return (
    <BannerStyle>
      <div className="site-section site-banner-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12">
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
            </div>
            <div className="column column-6 column-sm-12"></div>
          </div>
        </div>
      </div>
    </BannerStyle>
  )
}

export default Banner
