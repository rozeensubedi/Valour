import React from "react"
import SaleCountdownStyle from "./sale-countdown.style"
import SaleCountdownSectionOne from "./sale-countdown-section-one"
import SaleCountdownSectionTwo from "./sale-countdown-section-two"

function SaleCountdown() {
  return (
    <SaleCountdownStyle>
      <div className="site-section token-countdown-section">
        <div className="wrapper">
          <div className="column-row">
          <SaleCountdownSectionOne/>
          <SaleCountdownSectionTwo/>
          
          </div>
        </div>
      </div>
    </SaleCountdownStyle>
  )
}

export default SaleCountdown
