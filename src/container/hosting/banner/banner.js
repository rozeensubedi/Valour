import React from "react"
import { BannerStyle } from "./banner.style"
import PlaceholderLandscape from "../../../common/assets/images/placeholder-landscape.webp"
import BannerFeatureItem from "./banner-feature-item/banner-feature-item"
import { graphql, Link, useStaticQuery } from "gatsby"

function Banner({ bannerFeatureItems }) {
  const data = useStaticQuery(graphql`
    query hostingBanner {
      allHostingJson {
        edges {
          node {
            hostingBannerFeatureItems {
              bannerSpan
              bannerTitle
            }
          }
        }
      }
    }
  `)

  const { hostingBannerFeatureItems } = data.allHostingJson.edges[0].node

  return (
    <BannerStyle className="site-section site-banner-section">
      <div className="wrapper">
        <div className="column-row">
          <div className="column column-6 column-sm-12">
            <header className="section-header">
              <span className="sub-title">Premium WordPress Hosting</span>
              <h2 className="site-title site-title-big">
                Build a Powerful Online Presence with Valour.
              </h2>
              <div className="section-subtitle">
                Enjoy blazing-fast speeds, unbeatable uptime, and world-class
                support with Valour. Join a community of thriving businesses
                today!
              </div>
            </header>

            <div className="banner-button">
              <Link
                className="button button-rounded-big"
                to="/"
                aria-label="Choose A Plan"
              >
                Choose A Plan
              </Link>
              <Link
                className="button  button-rounded-big"
                to="/"
                aria-label="Get More Power"
              >
                Get More Power
              </Link>
            </div>
            <div className="banner-featured">
              {hostingBannerFeatureItems &&
                hostingBannerFeatureItems.map(
                  ({ bannerSpan, bannerTitle }, index) => {
                    return (
                      <BannerFeatureItem
                        key={`bannerFeatures${index}`}
                        itemClass="banner-featured-one"
                        bannerSpan={bannerSpan}
                        bannerTitleClass="site-title site-title-normal"
                        bannerTitle={bannerTitle}
                      />
                    )
                  }
                )}
            </div>
          </div>
          <div className="column column-6 column-sm-12">
            <div className="banner-image">
              <img src={PlaceholderLandscape} alt="Banner" />
            </div>
          </div>
        </div>
      </div>
    </BannerStyle>
  )
}

export default Banner
