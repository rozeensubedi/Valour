import React from "react"
import ServiceContentItemStyle from "./service-content-item.style"
import { Link } from "gatsby"

function ServiceContentItem({image, title, content, link}) {
  return (
      <ServiceContentItemStyle className="service-content-details">
      <div className="service-content-image mb-30">
        <img src={image} alt={`${title}`}  loading="lazy"/>
      </div>
      <div className="service-content-info text-center">
        <h3 className="site-title site-title-medium">{title}</h3>
        <p>
          {content}
        </p>
        <Link
          className="border-button"
          to={link}
          target="_blank"
          rel="noopener noreferrer"
        >
          Discover More
        </Link>
      </div>
      </ServiceContentItemStyle>
  )
}

export default ServiceContentItem
