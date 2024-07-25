import React from "react"
import ServiceItemStyle from "./service-item.style"

function ServiceItem({index, animationAttribute, shapeImage, image, name, title, content, buttonText}) {
  return (
    <ServiceItemStyle
      key={`services-${index}`}
      className="column column-4 column-sm-6 column-xs-12 mb-sm-30"
      data-aos={animationAttribute}
    >
      <div className="service-section-content">
        <div className="service-shape-box">
          <img src={shapeImage} alt="Shape" />
        </div>
        <div className="service-content-image">
          <img src={image} alt="Service Section" />
        </div>
        <div className="service-content-detail">
          <span>{name}</span>
          <h3 className="site-title site-title-medium">{title}</h3>
          <p>{content}</p>
          <button>{buttonText}</button>
        </div>
      </div>
    </ServiceItemStyle>
  )
}

export default ServiceItem
