import React from "react"
import DiscountAreaStyle from "./discount-area.style"
import { Link } from "gatsby"
import { IoRibbonSharp } from "react-icons/io5"
import DiscountImg from "../../../common/assets/images/travel/discount/discount-image.webp"
import DiscountItem from "./discount-item/discount-item"

function DiscountArea() {
  return (
    <DiscountAreaStyle>
      <div className="site-section site-discount-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-xs-12">
              <div className="discount-left-content">
                <h3 className="site-title site-title-big mb-20">
                  Get Special Offer
                </h3>
                <p className="mb-30">
                  Lorem ipsum dolor sit amet consectetur adipiscing elit.
                  <br />
                  Mauris nullam the Lorem ipsum dolor sit amet
                </p>
                <Link to="/booking" className="site-button" aria-label="Start booking">
                  Start Booking
                </Link>
              </div>
            </div>
            <div className="column column-6 column-xs-12">
              <div className="discount-right-content">
                <div className="discount-percentage">
                  <h3 className="site-title site-title-large">
                    35
                    <sup>%</sup>
                    <sub>off</sub>
                  </h3>
                  <ul className="discount-items">
                    <DiscountItem
                    icon={<IoRibbonSharp size={30} color="var(--site-primary-color"/> }
                    text="Unlimited Fonts"
                    />
                    <DiscountItem
                    icon={<IoRibbonSharp size={30} color="var(--site-primary-color"/> }
                    text="Free Fixes & Updates"
                    />
                    
                  
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="discount-image">
          <img src={DiscountImg}  alt="Special discount offer"  height={"100%"} width={"100%"}/>
        </div>
      </div>
    </DiscountAreaStyle>
  )
}

export default DiscountArea
