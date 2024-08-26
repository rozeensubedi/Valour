import React from "react"
import OurAppStyle from "./our-app.style"
import AppScreenshot from "../../../common/assets/images/crypto/our-app/app-image.webp"
import OurAppInfo from "./our-app-info/our-app-info"
import StoreSection from "./store-section/store-section"

function OurApp({ourAppFeatures, appsLogo}) {
  return (
    <OurAppStyle>
      <div className="site-section site-app-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <h2 className="site-title site-title-big">
              Get Started with our Crypto Apps today !!!
            </h2>
            <div className="section-subtitle">
              Simply download the app from your preferred app store, create an
              account, & explore real-time cryptocurrency prices, news, &
              portfolio tracking features to stay informed & manage your
              investments effectively.
            </div>
          </header>
          <div className="app-section-content">
            <div className="column-row">
              <div className="column column-6 column-sm-12 mb-sm-30">
                <OurAppInfo
                  title={ourAppFeatures[0].title}
                  content={ourAppFeatures[0].content}
                  alignment={"left"}
                />

                <StoreSection
                  logos={[appsLogo[0], appsLogo[1]]}
                  alignment={"left"}
                />
                <OurAppInfo
                  title={ourAppFeatures[1].title}
                  content={ourAppFeatures[1].content}
                  alignment={"left"}
                />
              </div>
              <div className="app-screenshot-image mb-sm-30">
                <img src={AppScreenshot} alt="App Screenshot" loading="lazy" />
              </div>
              <div className="column column-6 column-sm-12">
                <OurAppInfo
                  title={ourAppFeatures[2].title}
                  content={ourAppFeatures[2].content}
                  alignment={"right"}
                />

                <StoreSection
                  logos={[appsLogo[2], appsLogo[3]]}
                  alignment={"right"}
                />
                <OurAppInfo
                  title={ourAppFeatures[3].title}
                  content={ourAppFeatures[3].content}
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
