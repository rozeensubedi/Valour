import React from "react"
import ServiceItemStyle from "./service-item.style"

function ServiceItem({ serviceImage, text }) {
  return (
    <ServiceItemStyle>
      <span>
        {/* <GatsbyImage image={serviceImage} alt={`${text} service`} loading="lazy"/> */}
        <img src={serviceImage.images.fallback.src} alt={`${text} service`}  loading="lazy"/>
      </span>
      <span className="service-items-title">{text}</span>
    </ServiceItemStyle>
  )
}

export default ServiceItem
