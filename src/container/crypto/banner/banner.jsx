import React from "react"
import BannerStyle from "./banner.style"
import CounterItemTime from "./counter-time-item/counter-time-item"
import SiteButton from "./site-button/site-button"
import { Link } from "gatsby"
import Box from "@mui/material/Box"
import Slider from "@mui/material/Slider"
import { styled } from "@mui/material/styles"

function Banner({ cryptoLogo, bannerImage }) {
  function valuetext(value) {
    return `${value}°C`
  }

  const CustomSlider = styled(Slider)({
    "& .MuiSlider-thumb": {
      display: "none",
    },
    "& .MuiSlider-track": {
      height: 18,
      border: "none",
      borderRadius: "0",
      backgroundColor: "var(--site-primary-color)", // Rail color
    },

    "& .MuiSlider-rail": {
      height: 20,
      opacity: 0.5,
      border: "none",
      backgroundColor: "#FFFFFF26", // Rail color
      borderRadius: "0",
    },
  })

  return (
    <BannerStyle>
      <div className="site-section site-banner-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12">
              <header className="section-header">
                <h2 className="site-title site-title-large">
                  Bitcoin is peer to peer <span>innovative</span> network
                </h2>
                <div className="section-subtitle mb-30">
                  Discover how Bitcoin's innovative network transforms financial
                  transactions. Simplify your investments and stay ahead with
                  secure, decentralized solutions.
                </div>
                <Link to="/" className="button button-rounded-small">
                  Get Started
                </Link>
              </header>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="banner-content-detail ">
                <h3 className="site-title site-title-medium text-center mb-40">
                  Token Presale is Live
                </h3>
                <div className="counter-time text-center mb-40">
                  <CounterItemTime
                    numberone={"0"}
                    numbertwo={"0"}
                    title={"days"}
                  />
                  <CounterItemTime
                    numberone={"0"}
                    numbertwo={"0"}
                    title={"hours"}
                  />
                  <CounterItemTime
                    numberone={"0"}
                    numbertwo={"0"}
                    title={"minutes"}
                  />
                  <CounterItemTime
                    numberone={"0"}
                    numbertwo={"0"}
                    title={"seconds"}
                  />
                </div>
                <h4 className="site-title site-title-small mb-40">
                  $25,256,432 contribution received
                </h4>
                <div className="token-progress-bar mb-40">
                  <div className="token-price-goal">
                    <span>$5M Goal</span>
                    <span>$55M Cap</span>
                  </div>
                  <Box>
                    <CustomSlider
                      disabled
                      aria-label="Funding Progress"
                      value={(5/55)*100}
                      getAriaValueText={valuetext}
                      color="secondary"
                    />
                  </Box>
                  <div className="token-title-detail">
                    <span>Softcap Achieved in 1069 Days</span>
                    <span>Hardcap Target</span>
                  </div>
                </div>
                <div className="token-button">
                  <Link to="/" className="button button-rounded-small">
                    Purchase Tokens
                  </Link>
                  <Link
                    to="/"
                    className="button button-rounded-small button-transparent"
                  >
                    View White Paper
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BannerStyle>
  )
}

export default Banner
