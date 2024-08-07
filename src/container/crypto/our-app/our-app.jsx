import React from "react"
import OurAppStyle from "./our-app.style"
import GooglePlay from "../../../common/assets/images/crypto/our-app/google-play.svg"
import AppScreenshot from "../../../common/assets/images/crypto/our-app/app.png"

function OurApp() {
  return (
    <OurAppStyle>
      <div className="site-section site-app-section">
        <div className="wrapper">
          <header className="site-header text-center mb-50">
            <h2 className="site-title site-title-big mb-20">
              Get Started with our Crypto Apps today !!!
            </h2>
            <p>
              Simply download the app from your preferred app store, create an
              account, & explore real-time cryptocurrency prices, news, &
              portfolio tracking features to stay informed & manage your
              investments effectively.
            </p>
          </header>
          <div className="app-section-content">
            <div className="column-row">
              <div className="column column-6 column-md-12 column-sm-12">
                <div className="content-area content-area-left">
                  <h3 className="site-title site-title-medium">
                    Real-time Cryptocurrency Prices
                  </h3>
                  <p>
                    The app provides real-time updates on cryptocurrency prices,
                    allowing users to track the value of their favorite digital
                    assets and make informed trading decisions.
                  </p>
                </div>
                <div className="store-section store-section-left">
                  <div className="store-item-wrapper">
                    <img src={GooglePlay} />
                    <p>Google Play</p>
                  </div>
                  <div className="store-item-wrapper">
                    <img src={GooglePlay} />
                    <p>Google Play</p>
                  </div>
                </div>
                <div className="content-area content-area-left">
                  <h3 className="site-title site-title-medium">
                    Real-time Cryptocurrency Prices
                  </h3>
                  <p>
                    The app provides real-time updates on cryptocurrency prices,
                    allowing users to track the value of their favorite digital
                    assets and make informed trading decisions.
                  </p>
                </div>
              </div>
              <div className="app-screenshot-image">
                <img src={AppScreenshot} />
              </div>
              <div className="column column-6 column-md-12 column-sm-12">
                <div className="content-area content-area-right">
                  <h4 className="site-title site-title-medium">
                    Real-time Cryptocurrency Prices
                  </h4>
                  <p>
                    The app provides real-time updates on cryptocurrency prices,
                    allowing users to track the value of their favorite digital
                    assets and make informed trading decisions.
                  </p>
                </div>
                <div className="store-section store-section-right">
                  <div className="store-item-wrapper">
                    <img src={GooglePlay} />
                    <p>Google Play</p>
                  </div>
                  <div className="store-item-wrapper">
                    <img src={GooglePlay} />
                    <p>Google Play</p>
                  </div>
                </div>
                <div className="content-area content-area-right">
                  <h4 className="site-title site-title-medium">
                    Real-time Cryptocurrency Prices
                  </h4>
                  <p>
                    The app provides real-time updates on cryptocurrency prices,
                    allowing users to track the value of their favorite digital
                    assets and make informed trading decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </OurAppStyle>
  )
}

export default OurApp
