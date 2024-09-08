import React from "react"
import OurAppStyle from "./our-app.style"
import AppScreenshot from "../../../common/assets/images/crypto/our-app/app-image.webp"
import OurAppInfo from "./our-app-info/our-app-info"
import StoreSection from "./store-section/store-section"
import { graphql, useStaticQuery } from "gatsby"

function OurApp() {
  const data = useStaticQuery(graphql`
    query cryptoOurApp {
      allCryptoJson {
        edges {
          node {
            cryptoOurAppFeatures {
              content
              title
            }
            cryptoAppsLogo {
              image {
                publicURL
              }
              text
            }
          }
        }
      }
    }
  `)

  const { cryptoOurAppFeatures, cryptoAppsLogo } =
    data.allCryptoJson.edges[0].node
 

  return (
    <OurAppStyle>
      <div className="site-section site-app-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <h2 className="site-title site-title-big">
              Start Using Our Crypto Apps Today!
            </h2>
            <div className="section-subtitle">
              Download our app from your favorite app store, create an account,
              and dive into real-time cryptocurrency prices, news updates, and
              portfolio tracking. Stay informed and manage your investments with
              ease.
            </div>
          </header>
          <div className="app-section-content">
            <div className="column-row">
              <div className="column column-6 column-sm-12 mb-sm-30">
                <OurAppInfo
                  title={cryptoOurAppFeatures[0].title}
                  content={cryptoOurAppFeatures[0].content}
                  alignment={"left"}
                />

                <StoreSection
                  logos={[cryptoAppsLogo[0], cryptoAppsLogo[1]]}
                  alignment={"left"}
                />
                <OurAppInfo
                  title={cryptoOurAppFeatures[1].title}
                  content={cryptoOurAppFeatures[1].content}
                  alignment={"left"}
                />
              </div>
              <div className="app-screenshot-image mb-sm-30">
                <img src={AppScreenshot} alt="App Screenshot" loading="lazy" />
              </div>
              <div className="column column-6 column-sm-12">
                <OurAppInfo
                  title={cryptoOurAppFeatures[2].title}
                  content={cryptoOurAppFeatures[2].content}
                  alignment={"right"}
                />

                <StoreSection
                  logos={[cryptoAppsLogo[2], cryptoAppsLogo[3]]}
                  alignment={"right"}
                />
                <OurAppInfo
                  title={cryptoOurAppFeatures[3].title}
                  content={cryptoOurAppFeatures[3].content}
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
