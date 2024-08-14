import React, {useState} from "react"
import PricingStyleWrapper from "./pricing.style"
import PricingCard from "./pricing-card/pricing-card"

function Pricing({pricing}) {
    const [selectedPricingType, changePricingType] = useState("monthly")
    return (
        <PricingStyleWrapper className="site-section site-pricing-section">

            <div className="wrapper-small">
                <header className="section-header section-header-center">
                    <h2 className="site-title site-title-big">Affordable Plans to Fit Your Needs</h2>
                    <div className="section-subtitle">Get the best value for your investment with our competitive rates
                        and comprehensive features.
                    </div>
                </header>
            </div>

            <div className="wrapper">

                <div className="pricing-payment-type">
                    <button
                        onClick={() => {
                            changePricingType("monthly")
                        }}
                        className={`monthly-selector ${
                            selectedPricingType === "monthly"
                                ? "pricing-type-active"
                                : ""
                        }`}
                    >
                        Monthly
                    </button>
                    <button
                        onClick={() => {
                            changePricingType("annual")
                        }}
                        className={`button button-medium button-outline annual-selector ${
                            selectedPricingType === "annual" ? "pricing-type-active" : ""
                        }`}
                    >
                        Anually
                    </button>
                </div>

                <div className="plan-pricing-row">
                    {pricing.map(({type, price, description, features, link, isPopular}, index) => {
                        return <PricingCard
                            key={`pricing${index}`}
                            type={type}
                            price={price}
                            description={description}
                            features={features}
                            link={link}
                            isPopular={isPopular}
                            selectedPricingType={selectedPricingType}
                        />
                    })}

                </div>
            </div>

        </PricingStyleWrapper>
    )
}

export default Pricing
