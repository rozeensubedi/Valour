import React from 'react'
import BannerStyle from './banner.style'
import CheckIn from '../check-date/check-date'

function Banner() {
  return (
    <BannerStyle id='home'>
      <div className="site-section site-banner-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-12">
              <header className="section-header section-header-center">
                <h1 className="site-title site-title-large">
                Luxurious Private Island Retreat
                </h1>
                <div className="section-subtitle">
                Escape to your personal paradise where elegance meets serenity.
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