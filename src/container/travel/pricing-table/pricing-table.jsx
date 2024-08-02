import React from "react"
import PricingTableStyling from "./pricing-table.style"
import { Link } from "gatsby"

function PricingTable() {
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
            <div className="column column-4 column-md-6 column-sm-6 column-xs-12 mb-30">
              <div className="pricing-content pricing-left-content">
                <h4 className="site-title site-title-medium">Half Board</h4>
                <h2 className="pricing-area mb-30">
                  <strong className="site-title site-title-large">$50</strong> /
                  Day
                </h2>
                <div className="pricing-features-wrapper mb-20">
                  <ul className="pricing-features">
                    <li>
                      <span>Transfers from Airport</span>
                    </li>
                    <li>
                      <span>Minimum 3 Star Hotel</span>
                    </li>
                    <li>
                      <span>Alcohol beverages</span>
                    </li>
                    <li>
                      <span>Incl. Museum Tickets</span>
                    </li>
                    <li>
                      <span>Meals in Restaurants</span>
                    </li>
                  </ul>
                </div>
                <Link to="/" className="button">
                  View Trips
                </Link>
              </div>
            </div>
            <div className="column column-4 column-md-6 column-sm-6 column-xs-12 mb-30">
              <div className="pricing-content pricing-center-content">
                <h4 className="site-title site-title-medium">All Inclusive</h4>
                <h2 className="pricing-area mb-30">
                  <strong className="site-title site-title-large">$50</strong> /
                  Day
                </h2>
                <div className="pricing-features-wrapper mb-20">
                  <ul className="pricing-features">
                    <li>
                      <span>Transfers from Airport</span>
                    </li>
                    <li>
                      <span>Minimum 3 Star Hotel</span>
                    </li>
                    <li>
                      <span>Alcohol beverages</span>
                    </li>
                    <li>
                      <span>Incl. Museum Tickets</span>
                    </li>
                    <li>
                      <span>Meals in Restaurants</span>
                    </li>
                  </ul>
                </div>
                <Link to="/" className="button">
                  View Trips
                </Link>
              </div>
            </div>
            <div className="column column-4 column-md-6 column-sm-6 column-xs-12 mb-30">
              <div className="pricing-content pricing-right-content">
                <h4 className="site-title site-title-medium">
                  Excursions Included
                </h4>
                <h2 className="pricing-area mb-30">
                  <strong className="site-title site-title-large">$50</strong> /
                  Day
                </h2>
                <div className="pricing-features-wrapper mb-20">
                  <ul className="pricing-features">
                    <li>
                      <span>Transfers from Airport</span>
                    </li>
                    <li>
                      <span>Minimum 3 Star Hotel</span>
                    </li>
                    <li>
                      <span>Alcohol beverages</span>
                    </li>
                    <li>
                      <span>Incl. Museum Tickets</span>
                    </li>
                    <li>
                      <span>Meals in Restaurants</span>
                    </li>
                  </ul>
                </div>
                <Link to="/" className="button">
                  View Trips
                </Link>
              </div>
            </div>
          </div>
          <p className="text-center">* All trips include medical insurance *</p>
        </div>
      </div>
    </PricingTableStyling>
  )
}

export default PricingTable
