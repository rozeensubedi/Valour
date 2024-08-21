import React from 'react'
import BannerStyle from './banner.style'
import CheckIn from '../check-date/check-date'

function Banner() {
  return (
    <BannerStyle>
      <div className="site-section site-banner-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-12">
              <header className="section-header section-header-center">
                <h1 className="site-title site-title-large">
                  Boutique Private Island Resort
                </h1>
                <div className="section-subtitle">
                  The seaside haven of warmth, tranquility and restoration
                </div>
              </header>
            </div>
          </div>
        </div>
        <CheckIn />
      </div>
    </BannerStyle>
  )
}

export default Banner