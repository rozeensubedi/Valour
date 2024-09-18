import React from "react"
import DiscountAreaStyle from "./discount-area.style"
import { Link } from "gatsby"
import { IoRibbonSharp } from "react-icons/io5"
import PlaceholderPortrait from "../../../common/assets/images/placeholder-portrait.webp"
import DiscountItem from "./discount-item/discount-item"

function DiscountArea() {
  return (
    <DiscountAreaStyle>
      <div className="site-section site-discount-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-xs-12">
              <header className="section-header">
                <h2 className="site-title site-title-big">Get Special Offer</h2>
                <div className="section-subtitle mb-30">
                Discover unbeatable deals on your next adventure. Book now and enjoy extraordinary savings on top destinations.

                </div>
                <Link
                  to="/booking"
                  className="button"
                  aria-label="Start booking"
                >
                  Start Booking
                </Link>
              </header>
            </div>
            <div className="column column-6 column-xs-12">
              <div className="discount-content-detail">
                <h3 className="site-title site-title-large">
                  35
                  <sup>%</sup>
                  <sub>off</sub>
                </h3>
                <ul className="discount-items">
                  <DiscountItem
                    icon={<IoRibbonSharp size={30} />}
                    text="Access to Premium Features"
                  />
                  <DiscountItem
                    icon={<IoRibbonSharp size={30} />}
                    text="Lifetime Free Updates"
                  />
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="discount-image">
          <img
            src={PlaceholderPortrait}
            alt="Special discount offer"
            height={"100%"}
            width={"100%"}
            loading="lazy"

          />
        </div>
      </div>
    </DiscountAreaStyle>
  )
}

export default DiscountArea
