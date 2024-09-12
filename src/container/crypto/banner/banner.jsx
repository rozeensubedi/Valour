import React, { useEffect, useState } from "react"
import BannerStyle from "./banner.style"
import CounterItemTime from "./counter-time-item/counter-time-item"
import { Link } from "gatsby"
import Box from "@mui/material/Box"
import Slider from "@mui/material/Slider"
import { styled } from "@mui/material/styles"

function Banner() {

  const [timeLeft, setTimeLeft] = useState({
    daysTens: 0,
    daysUnits: 0,
    hoursTens: 0,
    hoursUnits: 0,
    minutesTens: 0,
    minutesUnits: 0,
    secondsTens: 0,
    secondsUnits: 0,
  });

  const getTargetDate = () => {
    const today = new Date();
    const targetDate = new Date(today.setMonth(today.getMonth() + 1));
    targetDate.setHours(0, 0, 0, 0); // Set to start of the day
    return targetDate;
  };
  const [targetDate, setTargetDate] = useState(getTargetDate());
  useEffect(() => {
    const intervalId = setInterval(() => {
      const now = new Date();
      const timeDiff = targetDate - now;

      if (timeDiff >= 0) {
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

        setTimeLeft({
          daysTens: Math.floor(days / 10),
          daysUnits: days % 10,
          hoursTens: Math.floor(hours / 10),
          hoursUnits: hours % 10,
          minutesTens: Math.floor(minutes / 10),
          minutesUnits: minutes % 10,
          secondsTens: Math.floor(seconds / 10),
          secondsUnits: seconds % 10,
        });
      } else {
        clearInterval(intervalId); // Stop the timer when the target date is reached
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [targetDate]);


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
                    numberone={timeLeft.daysTens}
                    numbertwo={timeLeft.daysUnits}
                    title={"days"}
                  />
                  <CounterItemTime
                      numberone={timeLeft.hoursTens}
                      numbertwo={timeLeft.hoursUnits}
                    title={"hours"}
                  />
                  <CounterItemTime
                     numberone={timeLeft.minutesTens}
                     numbertwo={timeLeft.minutesUnits}
                    title={"minutes"}
                  />
                  <CounterItemTime
                      numberone={timeLeft.secondsTens}
                      numbertwo={timeLeft.secondsUnits}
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
                      value={(25/55)*100}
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
