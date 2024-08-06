import React from "react"
import PricingTableStyling from "./pricing-table.style"
import PricingTableItem from "./pricing-table-item/pricing-table-item"

function PricingTable({ pricingTable }) {
  return (
    <PricingTableStyling>
      <div className="site-section site-pricing-section">
        <div className="wrapper">
          <header className="site-header text-center">
            <span className="sub-title">Pricing</span>
            <h3 className="site-title site-title-big">
              Affordable Travel Packages
            </h3>
            <p>
              We believe that everyone deserves to experience their dream
              vacation without breaking the bank. That's why we offer a price
              section on our website that features a range of affordable travel
            </p>
          </header>
          <div className=" column-row">
            {pricingTable &&
              pricingTable.map(({ title, align, pricing, features }, index) => {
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
