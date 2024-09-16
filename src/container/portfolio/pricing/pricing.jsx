import React from "react"
import PricingStyle from "./pricing.style"
import { graphql, Link, useStaticQuery } from "gatsby"
import { MdArrowOutward } from "react-icons/md"

function Pricing() {
  const data = useStaticQuery(graphql`
    query portfolioPricing {
      allPortfolioJson {
        edges {
          node {
            portfolioYourPlan {
              perWeek
              price
              totalHour
              type
            }
          }
        }
      }
    }
  `)

  const { portfolioYourPlan } = data.allPortfolioJson.edges[0].node

  return (
    <PricingStyle>
      <div className="site-section site-pricing-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-8 column-sm-12">
              <header className="section-header">
                <span className="sub-title">Pricing</span>
                <h2 className="site-title site-title-big">
                  Stay chill and pick your plan
                </h2>
              </header>
            </div>
            <div className="column column-4 column-sm-12">
              <Link to="/" className="button button-big button-rounded-small" aria-label="Contact us for a custom project">
                Contact for Custom Project
                <span>
                  <MdArrowOutward size={18} />
                </span>
              </Link>
            </div>
          </div>
          <div className="column-row">
            {portfolioYourPlan &&
              portfolioYourPlan.map(
                ({ perWeek, price, totalHour, type }, index) => {
                  return (
                    <div
                      key={`${type}-${index}`}
                      className="column column-4 column-sm-6 column-xs-12 mb-sm-30"
                    >
                      <div className="pricing-section-content">
                        <div className="pricing-top-content">
                          <span className="pricing-subtitle">{type}</span>
                          <span className="pricing-number">{price}</span>
                        </div>
                        <div className="pricing-bottom-content">
                          <div className="pricing-content-title">
                            <h3 className="site-title site-title-medium">
                              {totalHour}
                            </h3>
                            <span className="pricing-subtitle">{perWeek}</span>
                          </div>
                          <span className="pricing-arrow-icon">
                            <MdArrowOutward size={30} />
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                }
              )}
          </div>
        </div>
      </div>
    </PricingStyle>
  )
}

export default Pricing
