import React from "react"
import IntroToUsStyle from "./intro-to-us.style"
import { FaCheck } from "react-icons/fa6"
import IntroImage from "../../../common/assets/images/crypto/intro/intro-image.webp"
import IntroItem from "./intro-item/intro-item"
import { Link } from "gatsby"

function IntroToUs({ introList }) {
  return (
    <IntroToUsStyle>
      <div className="site-section site-intro-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-30">
              <header className="section-header">
                <h2 className="site-title site-title-big">
                  What is Valour Crypto ?
                </h2>
                <div className="section-subtitle">
                Discover diverse trading options with Valour Crypto. Engage in Spot Trades, Futures Trades, P2P transactions, Staking, Mining, and Margin trading to maximize your crypto experience.

                </div>
              </header>
              <div className="intro-feature-content">
                {introList &&
                  introList.map(({ title, content }, index) => {
                    return (
                      <IntroItem
                        icon={<FaCheck color="#fff" />}
                        title={title}
                        description={content}
                      />
                    )
                  })}
              </div>
              <Link to="/" className="button button-rounded-small">
                Explore More
              </Link>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="intro-image-content">
                <img
                  src={IntroImage}
                  alt="A visual representation of cryptocurrency trading options"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </IntroToUsStyle>
  )
}

export default IntroToUs
