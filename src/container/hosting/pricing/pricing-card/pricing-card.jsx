import React from "react"
import PricingCardStyle from "./pricing-card.style";
function PricingCard({type, price, description, features, link, isPopular, selectedPricingType}) {
    return (
        <PricingCardStyle className="plan-pricing-panel">
            <div className={`pricing-package-wrapper pricing-package-wrapper-${type}`}>
                {isPopular && <div className="pricing-badge">Popular</div>}{" "}
                <header className="plan-pricing-header">
                    <h3 className="site-title site-title-medium">{type}</h3>
                    <div className="pricing-package-price">
                        <span className="price-prefix">$</span>
                        <span
                            className="price-amount">{selectedPricingType === 'monthly' ? price.monthly : price.yearly}</span>
                        <span className="price-suffix">/month</span>
                    </div>
                </header>
                <div className="plan-pricing-description">
                    {description}
                </div>
                <div className="pricing-package-features">
                    <ul className="plan-pricing-list reset-list-style">
                        {features && features.map(({featureItem, icon}, index) => {
                            return (
                                <li key={`features${index}`} className="pricing-package-feature">
                                    {icon}
                                    <span>{featureItem}</span>
                                </li>
                            )
                        })}
                    </ul>
                </div>
                <a className="button button-medium button-block button-rounded-small pricing-package-button" href={link}>
                    Buy Now
                </a>
            </div>
        </PricingCardStyle>
    )
}
export default PricingCard
