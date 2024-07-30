import React from "react"

import VeniceImage from "../../../../common/assets/images/travel/popular-tours/venice.jpg"
import { RxLapTimer } from "react-icons/rx"
import { FaStar } from "react-icons/fa"
import { MdTour } from "react-icons/md"
import { Link } from "gatsby"
import PopularTourItemStyle from "./popular-tour-item.style"

function PopularTourItem() {
  return (
    <PopularTourItemStyle className="column column-4 column-sm-12 mb-40">
      <div className="popular-tour-item">
        <a href="#">
        <img src={VeniceImage} loading="lazy"/>

          </a>{" "}
        <div className="popular-tour-content">
          <h3 className="site-title site-title-small popular-tour-content-title mb-30">
            <Link to="/">
              <MdTour color="var(--site-secondary-color)" size={30} />
              <span>Venice, Rome and Milan - 9 Days 8 Nights</span>
            </Link>
          </h3>
          <div className="tour-info mb-10">
            <RxLapTimer size={18} color="var(--site-secondary-color" />
            <span className="days-left">7 days</span>
          </div>
          <div className="column-row">
            <div className="column column-6">
              <div className="review-section">
                <FaStar size={15} className="review-star" color="#ffa11a" />
                <FaStar size={15} className="review-star" color="#ffa11a" />
                <FaStar size={15} className="review-star" color="#ffa11a" />
                <FaStar size={15} className="review-star" color="#ffa11a" />
                <FaStar size={15} className="review-star" color="#ffa11a" />
                <span className="review-text">(1 Review)</span>
              </div>
            </div>
            <div className="column column-6 price-list">
              <span className="prev-price">$4300</span>
              <br />
              <span className="new-price">$3500</span>
            </div>
          </div>
          <div className="item-ribbon">Best Seller</div>
        </div>
      </div>
    </PopularTourItemStyle>
  )
}

export default PopularTourItem
