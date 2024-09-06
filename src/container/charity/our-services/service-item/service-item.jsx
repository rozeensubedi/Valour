import React from "react"
import { Link } from "gatsby"
import { FiArrowRightCircle } from "react-icons/fi"

function ServiceItem({ image, title, description, link }) {
  return (
    <div className="service-section-content">
      <div className="service-content-image">
      <img src={image.images.fallback.src} alt={title} loading="lazy" />
      </div>
      <div className="service-content-detail">
        <h3 className="site-title site-title-medium">{title}</h3>
        <p>{description}</p>
        <Link className="button" to={link} aria-label={`Learn more about ${title}`}>
          <FiArrowRightCircle size={20} />
        </Link>
      </div>
    </div>
  )
}

export default ServiceItem
