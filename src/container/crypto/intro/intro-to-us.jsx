import React from "react"
import IntroToUsStyle from "./intro-to-us.style"
import { FaCheck } from "react-icons/fa6"
import IntroImage from "../../../common/assets/images/crypto/intro/intro-image.webp"
import IntroItem from "./intro-item/intro-item"

function IntroToUs() {
  return (
    <IntroToUsStyle>
      <div className="site-section site-intro-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-30">
              <div className="intro-left-content">
                <h3 className="site-title site-title-big mb-20">
                  What is Valour Crypto ?
                </h3>
                <p>
                  Experience a variety of trading on Bitcost. You can use
                  various types of coin transactions such as Spot Trade, Futures
                  Trade, P2P, Staking, Mining, and margin.
                </p>
                <div className="intro-feature-content">
                  <IntroItem
                    icon={<FaCheck color="#fff" />}
                    title="View on real-time cryptocurrency prices"
                    description="Experience a variety of trading on Bitcost. You can use various types of
        coin transactions such as Spot Trade, Futures Trade, P2P, Staking,
        Mining, and margin."
                  />
                  <IntroItem
                    icon={<FaCheck color="#fff" />}
                    title="View on real-time cryptocurrency prices"
                    description="Experience a variety of trading on Bitcost. You can use various types of
        coin transactions such as Spot Trade, Futures Trade, P2P, Staking,
        Mining, and margin."
                  />
                </div>
                <a href="/" className="site-button" aria-label="Explore More">
                  Explore More
                </a>
              </div>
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
