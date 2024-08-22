import React from "react"

function BannerItem() {
  return (
    <div className="banner-section-content">
      <div className="banner-content-image">
        <img src={image} alt={country} />
      </div>
      <div className="banner-content-detail">
        <h3 className="site-title site-title-big">{country}</h3>
        <span>{activities} Activities to do</span>
      </div>
    </div>
  )
}

export default BannerItem
