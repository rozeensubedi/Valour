import React from "react"
import IntroToUsStyle from "./intro-to-us.style"
import { FaCheck } from "react-icons/fa6"
import IntroImage from "../../../common/assets/images/crypto/intro/intro-image.png"

function IntroToUs() {
  return (
    <IntroToUsStyle>
      <div className="site-section site-intro-section">
        <div className="wrapper">
          <div className="column-row">
           
            <div className="column column-6 column-sm-12">
              <div className="intro-to-us-section-two">
                <h3 className="site-title site-title-big mb-20">
                  What is Valour Crypto
                </h3>
                <p className="intro-content">
                  Experience a variety of trading on Bitcost. You can use
                  various types of coin transactions such as Spot Trade, Futures
                  Trade, P2P, Staking, Mining, and margin.
                </p>
                <div className="intro-section">
                  <h4 className="site-title site-title-medium mb-10">
                    <span>
                      <FaCheck color="#fff" size={20} />
                    </span>
                    <strong>View on real-time cryptocurrecy prices</strong>
                  </h4>
                  <p className="intro-section-content">
                    Experience a variety of trading on Bitcost. You can use
                    various types of coin transactions such as Spot Trade,
                    Futures Trade, P2P, Staking, Mining, and margin.
                  </p>
                </div>
                <div className="intro-section">
                  <h4 className="site-title site-title-medium mb-10">
                    <span>
                      <FaCheck color="#fff" size={20} />
                    </span>
                    <strong>View on real-time cryptocurrecy prices</strong>
                  </h4>
                  <p className="intro-section-content">
                    Experience a variety of trading on Bitcost. You can use
                    various types of coin transactions such as Spot Trade,
                    Futures Trade, P2P, Staking, Mining, and margin.
                  </p>
                </div>
                <a href="/" className="button explore-more">
                  Explore More
                </a>
              </div>
            </div>
             <div className="column column-6 column-sm-12">
              <div className="intro-to-us-section-one">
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
