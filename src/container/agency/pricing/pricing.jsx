import React from "react"
import { PricingStyleWrapper } from "./pricing.style"
import PricingCard from "./pricing-card/pricing-card"

function Pricing({pricingList}) {
  return (
    <PricingStyleWrapper>
      <div className="site-section site-pricing-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Best choice</span>
            <h2 className="site-title site-title-big">
              Choose the right plan for you
            </h2>
          </header>
          <div className="column-row">
            {pricingList.map(item => {
              return (
                <PricingCard
                  key={`pricingList${item.id}`}
                  id={item.id}
                  price={item.price}
                  pricingType={item.pricingType}
                  features={item.features}
                />
              )
            })}
          </div>
        </div>
      </div>
    </PricingStyleWrapper>
  )
}

export default Pricing
