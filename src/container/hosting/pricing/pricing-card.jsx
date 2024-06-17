import React from "react"
import { FaCheck } from "react-icons/fa6"

function PricingCard({ type, isPopular }) {
  return (
    <div className="column column-4">
      <div
        className={`pricing-package-wrapper pricing-package-wrapper-${type}`}
      >
        <div className="pricing-package-inner">
          <h4 className="pricing-package-title">{type}</h4>
          <div className="pricing-package-price">
            <span className="price-prefix">$</span>
            <span className="price-amount">15</span>
            <span className="price-suffix">/month</span>
            <p className="price-description">
              Lite Plan, Powerful Value, Unbeatable
            </p>
          </div>
          <div className="pricing-package-features">
            <ul>
              <li className="pricing-package-feature">
                <div className="pricing-package-feature-inner">
                  <FaCheck size={14} />

                  <span>1 Websites</span>
                </div>
              </li>
              <li className="pricing-package-feature">
                <div className="pricing-package-feature-inner">
                  <FaCheck size={14} />

                  <span>1 Websites</span>
                </div>
              </li>
              <li className="pricing-package-feature">
                <div className="pricing-package-feature-inner">
                  <FaCheck size={14} />

                  <span>1 Websites</span>
                </div>
              </li>
              <li className="pricing-package-feature">
                <div className="pricing-package-feature-inner">
                  <FaCheck size={14} />

                  <span>1 Websites</span>
                </div>
              </li>
              <li className="pricing-package-feature">
                <div className="pricing-package-feature-inner">
                  <FaCheck size={14} />

                  <span>1 Websites</span>
                </div>
              </li>
            </ul>
          </div>
          <a className="pricing-package-button">Get Started Now</a>
        </div>
        {isPopular && <div className="pricing-feature">Popular</div>}{" "}
      </div>
    </div>
  )
}

export default PricingCard
