import React from "react"
import SubscribeAreaStyle from "./subscribe-area.style"
import { Link } from "gatsby"

function SubscribeArea() {
  return (
    <SubscribeAreaStyle>
      <div className="site-section site-subscribe-section">
        <div className="wrapper-fluid">
          <div className="column-row column-row-collapse">
            <div className="column column-6 column-sm-12">
              <div className="subscribe-content subscribe-left-content">
                <h3 className="site-title site-title-big">
                  Discover Special Deals!
                </h3>
                <p>
                  Make sure to check out these special <br /> promotions.
                </p>
                <Link className="site-button" to="/">
                  See Tours
                </Link>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="subscribe-content subscribe-right-content">
                <h3 className="site-title site-title-big">
                  Don't miss a thing
                </h3>
                <p>
                  Get update to special deals and exclusive offers
                  <br /> Sign up to our newsletter!
                </p>
                <form className="subscribe-form">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Your Email Address"
                  />
                  <input
                    type="submit"
                    value="Subscribe"
                  />
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SubscribeAreaStyle>
  )
}

export default SubscribeArea
