import React from "react"
import PricingCardStyle from "./pricing-card.style"

function PricingCard({ price, pricingType, features }) {
  return (
    <PricingCardStyle className="column column-4 column-md-6 column-sm-6 column-xs-12">
      <div
        className={`pricing-card-with-border pricing-card-with-border-${pricingType.toLowerCase()}`}
      >
        <div
          className={`pricing-card pricing-card-${pricingType.toLowerCase()}`}
        >
          <h3
            className={`pricing-card-price pricing-card-price-${pricingType.toLowerCase()}`}
          >
            {price}
          </h3>
          <p
            className={`pricing-card-name pricing-card-name-${pricingType.toLowerCase()}`}
          >
            {pricingType.toLowerCase()}
          </p>
          <ul className={"pricing-card-list"}>
            {features.map((feature, idx) => {
              return <li key={`features${idx}`}>{feature}</li>
            })}
          </ul>
          <a href="#header-wrapper" className={`pricing-card-btn`}>
            Choose Plan
          </a>
          <p
            className={`pricing-card-tag-line pricing-card-tag-line-${pricingType.toLowerCase()}`}
          >
            No hidden charges!
          </p>
        </div>
      </div>
    </PricingCardStyle>
  )
}

export default PricingCard
