import React from "react"
import PricingCardStyle from "./pricing-card.style"
import { Link } from "gatsby"

function PricingCard({ price, pricingType, features }) {
  return (
    <PricingCardStyle className="column column-4 column-md-6 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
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
          <ul className={"reset-list-style pricing-card-list"}>
            {features && features.map((feature, idx) => {
              return <li key={`features${idx}`}>{feature}</li>
            })}
          </ul>
          <Link to="/" className="button button-medium button-block button-rounded-small">
            Choose Plan
          </Link>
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
