import React from "react"
import SubscribeAreaStyle from "./subscribe-area.style"
import { Link } from "gatsby"
import { SiMinutemailer } from "react-icons/si";

function SubscribeArea() {
  return (
    <SubscribeAreaStyle>
      <div className="wrapper subscribe-area-wrapper">
        <div className="column-row">
          <div className="column column-6 column-sm-12">
            <div className="discover-special-deals">
            <div className="image-bg-overlay">

            </div>
              <h3>Discover Special Deals!</h3>
              <p>Make sure to check out these special <br/> promotions.</p>
              <Link className="button" to="/">
                See Tours
              </Link>
            </div>
          </div>
          <div className="column column-6 column-sm-12">
            <div className="newsletter-area">
              <h3>Don't miss a thing</h3>
              <p>Get update to special deals and exclusive offers
                <br/> Sign up to our newsletter!
              </p>
              <form className="column-row subscribe-area">
              <SiMinutemailer className="column column-2" size={25} color="#8C8C8C"/>
                
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your Email Address"
                  className="column column-6"
                />
                <input type="submit" className="button column column-4" value="Subscribe" />
              </form>
            </div>
          </div>
        </div>
      </div>
    </SubscribeAreaStyle>
  )
}

export default SubscribeArea
