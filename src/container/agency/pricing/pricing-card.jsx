import React from "react"

function PricingCard() {
  return (
    <div className="pricing-card-with-border col-lg-4">
      <div className="pricing-card">
        <h2 className="pricing-card-price">$20.00</h2>
        <p className="pricing-card-name">basic pack</p>
        <ul className="pricing-card-list">
          <li>3 Full Courses</li>
          <li>Lifetime free support</li>
          <li>Upgrade options</li>
          <li>9 Days Time</li>
        </ul>
        <a href="#" className="pricing-card-btn">
          Choose Plan
        </a>
        <p className="pricing-card-tag-line">No hidden charges!</p>
      </div>
    </div>
  )
}

export default PricingCard
