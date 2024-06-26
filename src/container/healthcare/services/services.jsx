import React from 'react'
import ServiceStyle from './services.style'
import ServiceImgOne from "../../../common/assets/images/healthcare/services/service-img-one.jpg"
import ServiceShape from "../../../common/assets/images/healthcare/services/service-shape.png"

function Service() {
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
            <div className="column column-4 column-sm-6 column-xs-12">
              <div className="service-section-content">
                <div className="service-shape-box">
                  <img src={ServiceShape} alt="Shape Image"></img>
                </div>
                <div className="service-content-image">
                  <img src={ServiceImgOne} alt="Service Section Image"></img>
                </div>
                <div className="service-content-detail">
                  <span>Dr. Lenin Michel</span>
                  <h3 className="site-title site-title-medium">
                    Health & Research
                  </h3>
                  <p>
                    Exploring intersections of health and research to advance
                    medicine, improve treatments, and enhance well-being
                    globally through innovative studies.
                  </p>
                  <button>Read More</button>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12">
              <div className="service-section-content">
                <div className="service-shape-box">
                  <img src={ServiceShape} alt="Shape Image"></img>
                </div>
                <div className="service-content-image">
                  <img src={ServiceImgOne} alt="Service Section Image"></img>
                </div>
                <div className="service-content-detail">
                  <span>Dr. Lenin Michel</span>
                  <h3 className="site-title site-title-medium">
                    Health & Research
                  </h3>
                  <p>
                    Exploring intersections of health and research to advance
                    medicine, improve treatments, and enhance well-being
                    globally through innovative studies.
                  </p>
                  <button>Read More</button>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12">
              <div className="service-section-content">
                <div className="service-shape-box">
                  <img src={ServiceShape} alt="Shape Image"></img>
                </div>
                <div className="service-content-image">
                  <img src={ServiceImgOne} alt="Service Section Image"></img>
                </div>
                <div className="service-content-detail">
                  <span>Dr. Lenin Michel</span>
                  <h3 className="site-title site-title-medium">
                    Health & Research
                  </h3>
                  <p>
                    Exploring intersections of health and research to advance
                    medicine, improve treatments, and enhance well-being
                    globally through innovative studies.
                  </p>
                  <button>Read More</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ServiceStyle>
  )
}

export default Service