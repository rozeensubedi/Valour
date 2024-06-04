import React from "react"

function PricingCard({price, pricingType, features}) {
  return (
    <div className="column column-4">
      <div
        className={`pricing-card-with-border pricing-card-with-border-${pricingType.toLowerCase()}`}
      >
        <div
          className={`pricing-card pricing-card-${pricingType.toLowerCase()}`}
        >
          <h2
            className={`pricing-card-price pricing-card-price-${pricingType.toLowerCase()}`}
          >
            {price}
          </h2>
          <p
            className={`pricing-card-name pricing-card-name-${pricingType.toLowerCase()}`}
          >
            {pricingType.toLowerCase()}
          </p>
          <ul className={"pricing-card-list"}>
            {features.map((feature, idx) => {
              console.log(feature)
              return <li key={idx}>{feature}</li>
            })}
          </ul>
          <a href="#" className={`pricing-card-btn`}>
            Choose Plan
          </a>
          <p
            className={`pricing-card-tag-line pricing-card-tag-line-${pricingType.toLowerCase()}`}
          >
            No hidden charges!
          </p>
        </div>
      </div>
    </div>
  )
}

export default PricingCard
