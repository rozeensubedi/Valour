import React from "react"
import ServiceStyle from "./service.style"
import { FaArrowRightLong } from "react-icons/fa6"

function Service() {
  return (
    <ServiceStyle>
      <div className="site-section">
        <div className="wrapper">
          <span className="semi-title">Services</span>
          <h3 className="site-title site-title-big">My specialties</h3>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Harum odio
            officia, eum quia sit nemo ipsa laudantium labore
          </p>
          <div className="services-wrapper">
            <div className="column-row">
              <div className="column column-4">
                <div className="service-item">
                  <span className="service-item-image mb-20">
                    <FaArrowRightLong size={75} color="red" />
                  </span>

                  <h4 className="site-title site-title-medium">
                    Mobile Apps design
                  </h4>
                  <p className="service-item-content">
                    I throw myself down among the tall grass by the stream as
                    llie close to the earth.
                  </p>
                  <div className="icon-wrapper">
                    <FaArrowRightLong />
                  </div>
                </div>
              </div>
              <div className="column column-4">
                <div className="service-item">
                  <span className="service-item-image mb-20">
                    <FaArrowRightLong size={75} color="red" />
                  </span>

                  <h4 className="site-title site-title-medium">
                    Mobile Apps design
                  </h4>
                  <p className="service-item-content">
                    I throw myself down among the tall grass by the stream as
                    llie close to the earth.
                  </p>
                  <div className="icon-wrapper">
                    <FaArrowRightLong />
                  </div>
                </div>
              </div>
              <div className="column column-4">
                <div className="service-item">
                  <span className="service-item-image mb-20">
                    <FaArrowRightLong size={75} color="red" />
                  </span>

                  <h4 className="site-title site-title-medium">
                    Mobile Apps design
                  </h4>
                  <p className="service-item-content">
                    I throw myself down among the tall grass by the stream as
                    llie close to the earth.
                  </p>
                  <div className="icon-wrapper">
                    <FaArrowRightLong />
                  </div>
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
