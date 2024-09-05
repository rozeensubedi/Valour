import React from "react"
import { TiLocationArrow } from "react-icons/ti"
import TopDestinationItemStyle from "./top-destination-item.style"

function TopDestinationItem({ image, destination, days, price }) {
  return (
    <TopDestinationItemStyle className="top-destination-content">
      <div className="top-destination-image">
        <img
          src={image.images.fallback.src}
          alt={destination}
          height={"100%"}
          width={"100%"}
          loading="lazy"

        />
      </div>
      <div className="top-destination-details">
        <div className="destination-title-price">
          <h3 className="site-title site-title-medium">{destination}</h3>
          <span className="destination-price">${price}</span>
        </div>
        <div className="destination-trip-time">
          <TiLocationArrow aria-hidden="true" />
          {days} days Trip
        </div>
      </div>
    </TopDestinationItemStyle>
  )
}

export default TopDestinationItem
