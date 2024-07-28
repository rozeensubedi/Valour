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
              <div className="banner-section-content text-center">
                <h1 id='home' className="site-title site-title-extra-large">
                  Boutique Private Island Resort
                </h1>
                <p>The seaside haven of warmth, tranquility and restoration</p>
              </div>
            </div>
          </div>
        </div>
        <CheckIn />
      </div>
    </BannerStyle>
  )
}

export default Banner