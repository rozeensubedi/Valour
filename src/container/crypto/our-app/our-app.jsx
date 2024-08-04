import React from "react"
import OurAppStyle from "./our-app.style"
import GooglePlay from "../../../common/assets/images/crypto/our-app/google-play.svg"
import AppScreenshot from "../../../common/assets/images/crypto/our-app/app.png"

function OurApp() {
  return (
    <OurAppStyle>
      <div className="site-section">
        <div className="wrapper">
          <h3 className="site-title site-title-big">
            Get Started with our Crypto Apps
          </h3>
          <p className="mb-50">
            Simply download the app from your preferred app store, create an
            account, & explore real-time cryptocurrency prices, news, &
            portfolio tracking features to stay informed & manage your
            investments effectively.
          </p>
          <div className="container-wrapper">
            <div className="column-row">
              <div className="column column-6 column-md-12 column-sm-12">
                <div className="content-wrapper">
                  <div className="content-area content-area-left">
                    <h4 className="site-title site-title-medium">Real-time Cryptocurrency Prices</h4>
                    <p>
                      The app provides real-time updates on cryptocurrency
                      prices, allowing users to track the value of their
                      favorite digital assets and make informed trading
                      decisions.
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
                  <h4 className="site-title site-title-medium">Real-time Cryptocurrency Prices</h4>
                  <p>
                      The app provides real-time updates on cryptocurrency
                      prices, allowing users to track the value of their
                      favorite digital assets and make informed trading
                      decisions.
                    </p>
                  </div>
                </div>
              </div>
              <div className="app-screenshot mb-30">
                <img src={AppScreenshot} />
              </div>
              <div className="column column-6 column-md-12 column-sm-12">
                <div className="content-wrapper content-wrapper-right">
                  <div className="content-area content-area-right">
                  <h4 className="site-title site-title-medium">Real-time Cryptocurrency Prices</h4>
                  <p>
                      The app provides real-time updates on cryptocurrency
                      prices, allowing users to track the value of their
                      favorite digital assets and make informed trading
                      decisions.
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
                  <h4 className="site-title site-title-medium">Real-time Cryptocurrency Prices</h4>
                  <p>
                      The app provides real-time updates on cryptocurrency
                      prices, allowing users to track the value of their
                      favorite digital assets and make informed trading
                      decisions.
                    </p>
                  </div>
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
