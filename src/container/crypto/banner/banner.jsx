import React from "react"
import BannerStyle from "./banner.style"
import CounterItemTime from "./counter-time-item/counter-time-item"
import SiteButton from "./site-button/site-button"

function Banner({ cryptoLogo, bannerImage }) {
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
                <CounterItemTime number={"00"} title={"days"} />
                <CounterItemTime number={"00"} title={"hours"} />
                <CounterItemTime number={"00"} title={"minutes"} />
                <CounterItemTime number={"00"} title={"seconds"} />
              </div>
              <div className="banner-section">
                <SiteButton link={"/"} content={"BUY TOKENS -25% OFF"} />
                <SiteButton link={"/"} content={"WHITEPAPER"} />
              </div>
              <div className="banner-payment">
                <span className="banner-title">We accept :</span>
                <ul>
                  {cryptoLogo &&
                    cryptoLogo.map(({ icon, text }, index) => {
                      return (
                        <li key={`${text}-index`}>
                          <span>{icon}</span>
                          <span>{text}</span>
                        </li>
                      )
                    })}
                </ul>
              </div>
            </div>
            <div className="column column-7 column-md-6 column-sm-12">
              <div className="banner-image-content text-center">
                <img src={bannerImage} alt="Banner" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </BannerStyle>
  )
}

export default Banner
