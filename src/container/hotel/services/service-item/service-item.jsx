import React from "react"
import ServiceItemStyle from "./service-item.style"

function ServiceItem({ serviceImage, text }) {
  return (
    <ServiceItemStyle>
      <span>
        <img src={serviceImage} alt={text} />
      </span>
      <span className="service-items-title">{text}</span>
    </ServiceItemStyle>
  )
}

export default ServiceItem
