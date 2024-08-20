import React from "react"
import FeaturedItemStyle from "./featured-item.style"

function FeaturedItem({title,img, content}, index) {
  return (
    <FeaturedItemStyle className="featured-content-info">
        <div className="featured-icons  mb-30">
          <img src={img} alt={title} loading="lazy"/>
        </div>
        <h3 className="site-title site-title-medium">{title}</h3>
        <p>{content}</p>
    </FeaturedItemStyle>
  )
}

export default FeaturedItem
