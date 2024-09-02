import React, { useState } from "react"
import PricingStyleWrapper from "./pricing.style"
import PricingCard from "./pricing-card/pricing-card"
import { graphql, useStaticQuery } from "gatsby"

function Pricing() {
  const data = useStaticQuery(graphql`
    query HostingPricing {
      allHostingJson {
        edges {
          node {
            hostingPricing {
              description
              isPopular
              link
              price {
                monthly
                yearly
              }
              type
              features {
                featureItem
                icon
              }
            }
          }
        }
      }
    }
  `)

  const { hostingPricing } = data.allHostingJson.edges[0].node;

  const [selectedPricingType, changePricingType] = useState("monthly")
  return (
    <PricingStyleWrapper className="site-section site-pricing-section">
      <div className="wrapper-small">
        <header className="section-header section-header-center">
          <h2 className="site-title site-title-big">
            Tailored Plans for Every Budget
          </h2>
          <div className="section-subtitle">
            Discover great value with our flexible pricing and feature-rich
            options, designed to meet your unique needs.
          </div>
        </header>
      </div>

      <div className="wrapper">
        <div className="pricing-payment-type">
          <button
            onClick={() => {
              changePricingType("monthly")
            }}
            className={`monthly-selector button-medium button-rounded-big  ${
              selectedPricingType === "monthly" ? "pricing-type-active" : ""
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => {
              changePricingType("annual")
            }}
            className={`button button-medium button-rounded-big annual-selector ${
              selectedPricingType === "annual" ? "pricing-type-active" : ""
            }`}
          >
            Anually
          </button>
        </div>

        <div className="plan-pricing-row">
          {hostingPricing &&
            hostingPricing.map(
              (
                { type, price, description, features, link, isPopular },
                index
              ) => {
                return (
                  <PricingCard
                    key={`pricing${index}`}
                    type={type}
                    price={price}
                    description={description}
                    features={features}
                    link={link}
                    isPopular={isPopular}
                    selectedPricingType={selectedPricingType}
                  />
                )
              }
            )}
        </div>
      </div>
    </PricingStyleWrapper>
  )
}

export default Pricing
