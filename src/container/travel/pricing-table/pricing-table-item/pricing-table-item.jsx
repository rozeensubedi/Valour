import React from "react"
import { Link } from "gatsby"

function PricingTableItem({ title, align, pricing, features }) {
  return (
    <div className="column column-4 column-sm-6 column-xs-12 mb-30">
    <div className={`pricing-content pricing-${align}-content`}>
      <h4 className="site-title site-title-medium">{title}</h4>
      <h2 className="pricing-area mb-30">
        <strong className="site-title site-title-large">
          {pricing}
        </strong>{" "}
        / Day
      </h2>
      <div className="pricing-features-wrapper mb-20">
        <ul className="pricing-features">
          {features &&
            features.map((featureItem, index) => {
              return (
                <li key={`${featureItem}-${index}`}>
                  <span>{featureItem}</span>
                </li>
              )
            })}
        </ul>
      </div>
      <Link to='/' className="button" aria-label={`View trips for ${title}`}>
      View Trips
      </Link>
    </div>
  </div>

  )
}

export default PricingTableItem
