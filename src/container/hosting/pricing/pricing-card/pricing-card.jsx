import React from "react"
import PricingCardStyle from "./pricing-card.style";

function PricingCard({ type, price, description, features, link, isPopular, selectedPricingType }) {
  return (
    <PricingCardStyle className="column column-4 column-md-6 column-sm-6 column-xs-12 mb-30">
      <div
        className={`pricing-package-wrapper pricing-package-wrapper-${type}`}
      >
        <h3 className="site-title site-title-medium">{type}</h3>
        <div className="pricing-package-price">
          <span className="price-prefix">$</span>
          <span className="price-amount">{selectedPricingType === 'monthly' ? price.monthly : price.yearly}</span>
          <span className="price-suffix">/month</span>
          <p className="price-description">{description}</p>
        </div>
        <div className="pricing-package-features">
          <ul className="reset-list-style">
            {features && features.map(({ featureItem, icon }, index) => {
              return (
                <li key={`features${index}`} className="pricing-package-feature">
                  <div className="pricing-package-feature-inner">
                    {icon}

                    <span>{featureItem}</span>
                  </div>
                </li>
              )
            })}
          
           
          </ul>
        </div>
        <a className="pricing-package-button" href={link}>
          Get Started Now
        </a>
        {isPopular && <div className="pricing-feature">Popular</div>}{" "}
      </div>
    </PricingCardStyle>
  )
}

export default PricingCard
