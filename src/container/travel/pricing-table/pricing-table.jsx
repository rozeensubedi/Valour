import React from "react"
import PricingTableStyling from "./pricing-table.style"
import PricingTableItem from "./pricing-table-item/pricing-table-item"
import { graphql, useStaticQuery } from "gatsby"

function PricingTable() {
  const data = useStaticQuery(graphql`
    query travelPricingTable {
      allTravelJson {
        edges {
          node {
            travelPricingTable {
              align
              features
              pricing
              title
            }
          }
        }
      }
    }
  `)

  const {travelPricingTable} = data.allTravelJson.edges[0].node;

  return (
    <PricingTableStyling>
      <div className="site-section section-spacing-medium site-pricing-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Pricing Table</span>
            <h2 className="site-title site-title-big">
              Affordable Travel Packages
            </h2>
            <div className="section-subtitle">
              We believe that everyone deserves to experience their dream
              vacation without breaking the bank. That's why we offer a price
              section on our website that features a range of affordable travel
            </div>
          </header>
          <div className=" column-row">
            {travelPricingTable &&
              travelPricingTable.map(({ title, align, pricing, features }, index) => {
                return (
                  <PricingTableItem
                    key={`${title}-${index}`}
                    title={title}
                    align={align}
                    pricing={pricing}
                    features={features}
                  />
                )
              })}
          </div>
          <p className="text-center">* All trips include medical insurance *</p>
        </div>
      </div>
    </PricingTableStyling>
  )
}

export default PricingTable
