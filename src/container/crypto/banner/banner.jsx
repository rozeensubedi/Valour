import React from "react"
import BannerStyle from "./banner.style"
import { BsCurrencyBitcoin } from "react-icons/bs"
import { SiEthereum, SiRipple } from "react-icons/si"
import { FaLitecoinSign } from "react-icons/fa6"
import BannerImg from "../../../common/assets/images/crypto/banner/banner-image.webp"

function Banner() {
  return (
    <BannerStyle>
      <div className="site-section site-banner-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-5 column-md-6 column-sm-12 mb-sm-50">
              <h1 className="site-title site-title-big mb-30">
                <span>Bitcoin</span> is peer to peer innovative{" "}
                <span>network</span>
              </h1>
              <h3 className="site-title site-title-small mb-20">
                Token Presale is Live
              </h3>
              <div className="counter-time text-center mb-30">
                <div className="counter-time-item">
                  <span className="counter-number">00</span>
                  <span className="counter-title">Days</span>
                </div>
                <div className="counter-time-item">
                  <span className="counter-number">00</span>
                  <span className="counter-title">hours</span>
                </div>
                <div className="counter-time-item">
                  <span className="counter-number">00</span>
                  <span className="counter-title">minutes</span>
                </div>
                <div className="counter-time-item">
                  <span className="counter-number">00</span>
                  <span className="counter-title">seconds</span>
                </div>
              </div>
              <div className="banner-section">
                <a className="site-button" href="">
                  BUY TOKENS -25% OFF
                </a>
                <a className="site-button" href="">
                  WHITEPAPER
                </a>
              </div>
              <div className="banner-payment">
                <span className="banner-title">We accept :</span>
                <ul>
                  <li>
                    <span>
                      <BsCurrencyBitcoin size={25} />
                    </span>
                    <span>Bitcoin</span>
                  </li>
                  <li>
                    <span>
                      <SiEthereum size={25} />
                    </span>
                    <span>Ethereum</span>
                  </li>
                  <li>
                    <span>
                      <FaLitecoinSign size={25} />
                    </span>
                    <span>Litecoin</span>
                  </li>
                  <li>
                    <span>
                      <SiRipple size={20} />
                    </span>
                    <span>Ripple</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="column column-7 column-md-6 column-sm-12">
              <div className="banner-image-content text-center">
                <img src={BannerImg} alt="Banner Image" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </BannerStyle>
  )
}

export default Banner
