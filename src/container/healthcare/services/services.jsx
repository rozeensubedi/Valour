import React from "react"
import ServiceStyle from "./services.style"
import { data } from "../../../common/data/healthcare"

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
                  Our Most Popular Medical Services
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
                  <div key={`services-${index}`} className="column column-4 column-sm-6 column-xs-12 mb-sm-30" data-aos={animationAttribute}>
                    <div className="service-section-content">
                      <div className="service-shape-box">
                        <img src={shapeImage} alt="Shape Image"></img>
                      </div>
                      <div className="service-content-image">
                        <img src={image} alt="Service Section Image"></img>
                      </div>
                      <div className="service-content-detail">
                        <span>{name}</span>
                        <h3 className="site-title site-title-medium">
                          {title}
                        </h3>
                        <p>{content}</p>
                        <button>{buttonText}</button>
                      </div>
                    </div>
                  </div>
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
