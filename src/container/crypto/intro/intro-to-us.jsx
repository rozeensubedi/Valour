import React from "react"
import IntroToUsStyle from "./intro-to-us.style"
import { FaCheck } from "react-icons/fa6"
import IntroImage from "../../../common/assets/images/crypto/intro/intro-image.webp"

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
                  <div className="intro-feature-list">
                    <h4 className="site-title site-title-small">
                      <span>
                        <FaCheck color="#fff" />
                      </span>
                      View on real-time cryptocurrecy prices
                    </h4>
                    <p>
                      Experience a variety of trading on Bitcost. You can use
                      various types of coin transactions such as Spot Trade,
                      Futures Trade, P2P, Staking, Mining, and margin.
                    </p>
                  </div>
                  <div className="intro-feature-list">
                    <h4 className="site-title site-title-small">
                      <span>
                        <FaCheck color="#fff" />
                      </span>
                      View on real-time cryptocurrecy prices
                    </h4>
                    <p>
                      Experience a variety of trading on Bitcost. You can use
                      various types of coin transactions such as Spot Trade,
                      Futures Trade, P2P, Staking, Mining, and margin.
                    </p>
                  </div>
                </div>
                <a href="/" className="site-button">
                  Explore More
                </a>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="intro-image-content">
                <img src={IntroImage} alt="Intro Section" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </IntroToUsStyle>
  )
}

export default IntroToUs
