import React from "react"
import { PricingStyleWrapper } from "./pricing.style"
import PricingCard from "./pricing-card"
import data from "../../../common/data/Agency/index.json"

function Pricing() {
  return (
    <PricingStyleWrapper>
      <section id="pricing" className="site-section">
        <div className="wrapper">
          <h2 className="site-title site-title-large text-center mb-40">
            Choose the right <br /> plan for you
          </h2>
          <div className="column-row">
            {data.pricing.map(item => {
              if (item.features != undefined) {
                return (
                  <PricingCard
                    key={item.id}
                    id={item.id}
                    price={item.price}
                    pricingType={item.pricingType}
                    features={item.features}
                  />
                )
              }
            })}
          </div>
        </div>
      </section>
    </PricingStyleWrapper>
  )
}

export default Pricing
