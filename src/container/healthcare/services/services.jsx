import React from "react"
import ServiceStyle from "./services.style"
import { data } from "../../../common/data/healthcare"
import ServiceItem from "./service-item/service-item"

function Service() {
  const { services } = data

  return (
    <ServiceStyle>
      <div className="site-section site-service-section">
        <div className="wrapper">
          <div className="column-row mb-40">
            <div className="column column-12">
              <header>
                <span className="sub-title">OUR SERVICES</span>
                <h2 className="site-title site-title-big">
                Explore Our Most Popular Medical Services
                </h2>
              </header>
            </div>
          </div>
          <div className="column-row">
            {services.map(
              (
                { image, shapeImage, name, title, content, buttonText, link, animationAttribute },
                index
              ) => {
                return (
                  <ServiceItem
                  key={`services-${index}`}
                  index={index}
                  animationAttribute={animationAttribute}
                  shapeImage={shapeImage}
                  image={image}
                  name={name}
                  title={title}
                  content={content}
                  buttonText={buttonText}
                  />
                )
              }
            )}
          </div>
        </div>
      </div>
    </ServiceStyle>
  )
}

export default Service
