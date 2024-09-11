import React from "react"
import ServiceItemStyle from "./service-item.style"
import { Link } from "gatsby"

function ServiceItem({animationAttribute, shapeImage, image, name, title, content, buttonText}) {

  return (
    <ServiceItemStyle
      
      className="column column-4 column-sm-6 column-xs-12 mb-sm-30"
      data-aos={animationAttribute}
    >
      <div className="service-section-content">
        <div className="service-shape-box">
          {/* <GatsbyImage image={shapeImage} alt="Shape" /> */}
          <img src={shapeImage.images.fallback.src} alt="Shape" />
        </div>
        <div className="service-content-image">
          {/* <GatsbyImage image={image} alt="Service Section" /> */}
          <img src={image.images.fallback.src} alt={"Shape"} />
        </div>
        <div className="service-content-detail">
          <span>{name}</span>
          <h3 className="site-title site-title-medium">{title}</h3>
          <p>{content}</p>
          <Link className="button button-rounded-small" to="/service">{buttonText}</Link>
        </div>
      </div>
    </ServiceItemStyle>
  )
}

export default ServiceItem
