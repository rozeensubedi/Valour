import React from "react"
import FeaturedItemStyle from "./featured-item.style"

function FeaturedItem({title,img, content}, index) {
  return (
    <FeaturedItemStyle key={`${title}-${index}`} className="column column-6 column-xs-12">
      <div className="featured-content-info">
        <div className="featured-icons  mb-30">
          <img src={img} alt={title} loading="lazy"/>
        </div>
        <h3 className="site-title site-title-medium">{title}</h3>
        <p>{content}</p>
      </div>
    </FeaturedItemStyle>
  )
}

export default FeaturedItem
