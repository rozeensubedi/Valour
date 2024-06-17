import React, { useState } from "react"
import PricingStyleWrapper from "./pricing.style"
import PricingCard from "./pricing-card"

function Pricing() {
  const [selectedPricingType, changePricingType] = useState("monthly")
  return (
    <PricingStyleWrapper>
      <div className="wrapper">
        <div className="pricing-heading-wrapper">
          <h1 className="pricing-title">Simple Pricing</h1>
          <p className="pricing-content">
            Our Transparent Pricing Ensures Affordability Without Compromising
            On Premium Features And Support
          </p>
          <div className="pricing-type-selector-wrapper">
            <button
              onClick={() => {
                changePricingType("monthly")
              }}
              className={`monthly-selector ${
                selectedPricingType == "monthly" ? "pricing-type-active" : ""
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => {
                changePricingType("annual")
              }}
              className={`annual-selector ${
                selectedPricingType == "annual" ? "pricing-type-active" : ""
              }`}
            >
              Anually
            </button>
          </div>
        </div>
        <div className="pricing-cards">
        <div className="column-row">
         <PricingCard
         type='lite'

         />
         <PricingCard
         type="premium"
         isPopular={true}
         />
         <PricingCard
         type="enterprise"
         />
        </div>
        </div>
      </div>
    </PricingStyleWrapper>
  )
}

export default Pricing
