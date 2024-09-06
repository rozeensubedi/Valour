import React from "react"
import ServiceContentItemStyle from "./service-content-item.style"
import { Link } from "gatsby"

function ServiceContentItem({image, title, content, link}) {
  return (
      <ServiceContentItemStyle>
      <div className="service-content-image service-content-details mb-30 ">
        {/* <GatsbyImage image={image} alt={`${title}`}  loading="lazy"/> */}
        <img src={image.images.fallback.src} alt={`${title}`} loading="lazy" />
      </div>
      <div className="service-content-info text-center">
        <h3 className="site-title site-title-medium">{title}</h3>
        <p>
          {content}
        </p>
        <Link
          className="button"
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
