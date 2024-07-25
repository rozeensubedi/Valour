import React, { useState } from "react"
import PricingStyleWrapper from "./pricing.style"
import PricingCard from "./pricing-card/pricing-card"

function Pricing({pricing}) {
  const [selectedPricingType, changePricingType] = useState("monthly")
  return (
    <PricingStyleWrapper>
      <div className="site-section site-pricing-section">
        <div className="wrapper">
          <div className="column-row mb-50">
            <div className="column column-12">
              <h2 className="site-title site-title-big">Simple Pricing</h2>
              <p className="pricing-content">
                Our Transparent Pricing Ensures Affordability Without
                Compromising On Premium Features And Support
              </p>
              <div className="pricing-payment-type">
                <button
                  onClick={() => {
                    changePricingType("monthly")
                  }}
                  className={`monthly-selector ${
                    selectedPricingType === "monthly"
                      ? "pricing-type-active"
                      : ""
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => {
                    changePricingType("annual")
                  }}
                  className={`annual-selector ${
                    selectedPricingType === "annual" ? "pricing-type-active" : ""
                  }`}
                >
                  Anually
                </button>
              </div>
            </div>
          </div>
          <div className="column-row">
            {pricing.map(({type, price, description, features, link, isPopular}, index)=>{
                return <PricingCard
                key={`pricing${index}`}
                type={type}
                price={price}
                description={description}
                features={features}
                link={link}
                isPopular={isPopular}
                selectedPricingType={selectedPricingType}
                />
            })}
          
          </div>
        </div>
      </div>
    </PricingStyleWrapper>
  )
}

export default Pricing
