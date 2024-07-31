import React from "react"
import PricingTableStyling from "./pricing-table.style"
import { Link } from "gatsby"

function PricingTable() {
  return (
    <PricingTableStyling>
      <div className="wrapper pricing-table-wrapper">
        <h3 className="site-title site-title-big">
          Affordable Travel Packages
        </h3>
        <p>
          We believe that everyone deserves to experience their dream vacation
          without breaking the bank. That's why we offer a price section on our
          website that features a range of affordable travel
        </p>
        <div className=" column-row pricing-table-wrapper">
          <div className="column column-4 column-md-12 column-sm-12 mb-30">
            <div className="pricing-table-item pricing-table-item-half-board">
              <h4 className="site-title site-title-medium">Half Board</h4>
              <h2 className="pricing-area mb-30">
                <strong className="site-title site-title-large">$50</strong> /
                Day
              </h2>
              <div className="pricing-features-wrapper">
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
          <div className="column column-4 column-md-12 column-sm-12 mb-30">
            <div className="pricing-table-item pricing-table-item-all-inclusive">
              <h4 className="site-title site-title-medium">All Inclusive</h4>
              <h2 className="pricing-area mb-30">
                <strong className="site-title site-title-large">$50</strong> /
                Day
              </h2>
              <div className="pricing-features-wrapper">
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
          <div className="column column-4 column-md-12 column-sm-12 mb-30">
            <div className="pricing-table-item pricing-table-item-excursions-included">
              <h4 className="site-title site-title-medium">
                Excursions Included
              </h4>
              <h2 className="pricing-area mb-30">
                <strong className="site-title site-title-large">$50</strong> /
                Day
              </h2>
              <div className="pricing-features-wrapper">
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
        <p>* All trips include medical insurance</p>
      </div>
    </PricingTableStyling>
  )
}

export default PricingTable
