import React, { useEffect, useState } from "react"

import { Link } from "gatsby"
import TimerComponent from "./timer-component/timer-component"
function SaleCountdownSectionOne() {

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Target date (1 month from now, October 9, 2024)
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

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        clearInterval(intervalId); // Stop the timer when the target date is reached
      }
    }, 1000);

    return () => clearInterval(intervalId); // Cleanup the interval on component unmount
  }, [targetDate]);
  return (
    <div className="column column-6 column-sm-12 mb-sm-50">
      <div className="countdown-left-content">
        <h3 className="site-title site-title-medium mb-10">
        Time Left for Pre-Token Sale
        </h3>
        <div className="countdown-timer mb-10">
          <TimerComponent number={timeLeft.days} timeType="d" />
          <span className="divider">:</span>
          <TimerComponent number={timeLeft.hours} timeType="h" />
          <span className="divider">:</span>
          <TimerComponent number={timeLeft.minutes} timeType="m" />
          <span className="divider">:</span>
          <TimerComponent number={timeLeft.seconds} timeType="s" />
        </div>
        <p className="mb-30">
        Don't miss out! Purchase tokens now and maximize your crypto gains.
        </p>
        <h3 className="site-title site-title-small mb-20">Valour</h3>
        <p className="mb-30">Price 1(DDT) = $0.000139 per (USD)</p>
        <div className="progress-bar-area">
          <div className="total-and-targeted">
          <span>Total Raised: $25,555 (26% of Target)</span>
          <span>Target: $100,000</span>
          </div>
          <div className="progress-bar mb-40">
            <div className="active-progress-bar"></div>
          </div>
        </div>
        <Link className="button button-rounded-small" to="/" aria-label="Buy Token">
        Purchase Token
        </Link>
      </div>
    </div>
  )
}

export default SaleCountdownSectionOne
