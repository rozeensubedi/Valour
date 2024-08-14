import React from "react"
import OurAppStyle from "./our-app.style"
import GooglePlay from "../../../common/assets/images/crypto/our-app/google-play.svg"
import AppScreenshot from "../../../common/assets/images/crypto/our-app/app-image.webp"
import OurAppInfo from "./our-app-info/our-app-info"
import StoreSection from "./store-section/store-section"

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
              <div className="column column-6 column-sm-12 mb-sm-30">
              

                <OurAppInfo
                  title={"Real-time Cryptocurrency Prices"}
                  content="The app provides real-time updates on cryptocurrency prices,
                    allowing users to track the value of their favorite digital
                    assets and make informed trading decisions."
                  alignment={"left"}
                />

                <StoreSection alignment={"left"} />
                <OurAppInfo
                  title={"Real-time Cryptocurrency Prices"}
                  content="The app provides real-time updates on cryptocurrency prices,
                    allowing users to track the value of their favorite digital
                    assets and make informed trading decisions."
                  alignment={"left"}
                />
              </div>
              <div className="app-screenshot-image mb-sm-30">
                <img src={AppScreenshot} alt="App Screenshot" loading="lazy"/>
              </div>
              <div className="column column-6 column-sm-12">
                <OurAppInfo
                  title={"Real-time Cryptocurrency Prices"}
                  content="The app provides real-time updates on cryptocurrency prices,
                    allowing users to track the value of their favorite digital
                    assets and make informed trading decisions."
                  alignment={"right"}
                />

                <StoreSection alignment={"right"} />
                <OurAppInfo
                  title={"Real-time Cryptocurrency Prices"}
                  content="The app provides real-time updates on cryptocurrency prices,
                    allowing users to track the value of their favorite digital
                    assets and make informed trading decisions."
                  alignment={"right"}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </OurAppStyle>
  )
}

export default OurApp
