import React from "react"
import SaleCountdownStyle from "./sale-countdown.style"
import SaleCountdownSectionOne from "./sale-countdown-section-one"
import SaleCountdownSectionTwo from "./sale-countdown-section-two"
import ShapeRight from "../shape-right/shape-right"

function SaleCountdown({tokenSaleList}) {
  return (
    <SaleCountdownStyle>
      <div className="site-section token-countdown-section">
        <div className="wrapper">
          <div className="column-row">
          <SaleCountdownSectionOne/>
          <SaleCountdownSectionTwo tokenSaleList={tokenSaleList}/> 
          </div>
        </div>
        <ShapeRight />
      </div>
    </SaleCountdownStyle>
  )
}

export default SaleCountdown
