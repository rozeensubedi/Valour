import React from "react"
import ServiceItemStyle from "./service-item.style"

function ServiceItem({ title, content, icon, index }) {
  return (
    <ServiceItemStyle
      key={`services${title}-${index}`}
      className="column column-4 column-md-6 column-sm-6 column-xs-12 mb-30"
    >
      <div className="service-section-detail text-center">
        <h3 className="site-title site-title-medium">{title}</h3>
        <p>{content}</p>
        <div className="icons-button">{icon}</div>
      </div>
    </ServiceItemStyle>
  )
}

export default ServiceItem
