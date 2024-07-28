import React from "react"
import ServiceContentItemStyle from "./service-content-item.style"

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
        <a
          className="border-button"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
        >
          Discover More
        </a>
      </div>
      </ServiceContentItemStyle>
  )
}

export default ServiceContentItem
