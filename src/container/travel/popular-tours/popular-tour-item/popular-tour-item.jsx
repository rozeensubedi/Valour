import React from "react"

import { RxLapTimer } from "react-icons/rx"
import { FaStar } from "react-icons/fa"
import { MdTour } from "react-icons/md"
import { Link } from "gatsby"
import PopularTourItemStyle from "./popular-tour-item.style"

function PopularTourItem({image, title, duration, reviewCount, previousPrice, currentPrice, link, ribbon}) {
  return (
    <PopularTourItemStyle>
      <div className="popular-tour-item">
        <div className="popular-tour-image">
        <Link to={link} aria-label={`View details of ${title}`}>
        <img src={image.images.fallback.src} loading="lazy" alt={`image of ${title}`}  height={"100%"} width={"100%"}/>
          </Link>{" "}
          <div className="popular-tour-categories">{ribbon}</div>
        </div>
        <div className="popular-tour-content">
          <h3 className="site-title site-title-medium mb-20">
          <Link to={link} aria-label={`View details of ${title}`}>
          <MdTour />
              {title}
            </Link>
          </h3>
          <div className="popular-tour-info mb-10">
            <RxLapTimer size={18} color="var(--site-secondary-color" />
            <span className="days-left">{duration} days</span>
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
                  <span className="review-text">({reviewCount} Review)</span>
                </div>
              </div>
              <div className="column column-4">
                <span className="prev-price">${previousPrice}</span>
                <br />
                <span className="new-price">${currentPrice}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PopularTourItemStyle>
  )
}

export default PopularTourItem
