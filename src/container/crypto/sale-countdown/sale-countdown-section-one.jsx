import React from "react"

import { Link } from "gatsby"
import TimerComponent from "./timer-component/timer-component"
function SaleCountdownSectionOne() {
  return (
    <div className="column column-6 column-sm-12 mb-sm-30">
      <div className="countdown-left-content">
        <h3 className="site-title site-title-medium mb-10">
        Time Left for Pre-Token Sale
        </h3>
        <div className="countdown-timer mb-10">
          <TimerComponent number="15" timeType="d" />
          <span className="divider">:</span>
          <TimerComponent number="12" timeType="h" />
          <span className="divider">:</span>
          <TimerComponent number="18" timeType="m" />
          <span className="divider">:</span>
          <TimerComponent number="0" timeType="s" />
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
