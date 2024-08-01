import React from "react"

import TourImgOne from "../../../../common/assets/images/travel/popular-tours/tour-image-one.webp"
import { RxLapTimer } from "react-icons/rx"
import { FaStar } from "react-icons/fa"
import { MdTour } from "react-icons/md"
import { Link } from "gatsby"
import PopularTourItemStyle from "./popular-tour-item.style"

function PopularTourItem() {
  return (
    <PopularTourItemStyle>
      <div className="popular-tour-item">
        <div className="popular-tour-image">
          <a href="#">
            <img src={TourImgOne} loading="lazy" />
          </a>{" "}
          <div className="item-tags">Best Seller</div>
        </div>
        <div className="popular-tour-content">
          <h3 className="site-title site-title-medium mb-20">
            <Link to="/">
              <MdTour />
              Venice, Rome and Milan - 9 Days 8 Nights
            </Link>
          </h3>
          <div className="popular-tour-info mb-10">
            <RxLapTimer size={18} color="var(--site-secondary-color" />
            <span className="days-left">7 days</span>
          </div>
          <div className="popular-price-rate">
            <div className="column-row">
              <div className="column column-8">
                <div className="review-section">
                  <FaStar size={17} className="review-star" color="#ffa11a" />
                  <FaStar size={17} className="review-star" color="#ffa11a" />
                  <FaStar size={17} className="review-star" color="#ffa11a" />
                  <FaStar size={17} className="review-star" color="#ffa11a" />
                  <FaStar size={17} className="review-star" color="#ffa11a" />
                  <span className="review-text">(1 Review)</span>
                </div>
              </div>
              <div className="column column-4 price-list">
                <span className="prev-price">$4300</span>
                <br />
                <span className="new-price">$3500</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PopularTourItemStyle>
  )
}

export default PopularTourItem
