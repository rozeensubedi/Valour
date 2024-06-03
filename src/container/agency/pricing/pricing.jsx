import React from "react"
import { PricingStyleWrapper } from "./pricing.style"
import PricingCard from "./pricing-card"

function Pricing() {
  return (
    <PricingStyleWrapper>
      <section id="pricing">
        <h2 className="block-title">Choose the right <br/> plan for you</h2>
        <div className="pricing-cards-wrapper row">
         <PricingCard/>
         <PricingCard/>
         <PricingCard/>
        </div>
      </section>
    </PricingStyleWrapper>
  )
}

export default Pricing
