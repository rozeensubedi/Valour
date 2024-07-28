import React from "react"
import ServiceItemStyle from "./service-item.style"

function ServiceItem({ serviceImage, text }) {
  return (
    <ServiceItemStyle>
      <span>
        <img src={serviceImage} alt={`${text} service`} loading="lazy"/>
      </span>
      <span className="service-items-title">{text}</span>
    </ServiceItemStyle>
  )
}

export default ServiceItem
