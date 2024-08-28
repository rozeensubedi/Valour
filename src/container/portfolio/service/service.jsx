import React from "react"
import ServiceStyle from "./service.style"
import { FaArrowRightLong } from "react-icons/fa6"
import { IoPhonePortraitSharp } from "react-icons/io5"

function Service() {
  return (
    <ServiceStyle>
      <div className="site-section">
        <div className="wrapper">
          <span className="semi-title">Services</span>
          <h3 className="site-title site-title-big mb-30">My specialties</h3>

          <div className="services-wrapper">
            <div className="column-row">
              <div className="column column-4">
                <div className="service-item">
                  <div className="service-item-image mb-30">
                    <IoPhonePortraitSharp size={60} color="red" />
                  </div>

                  <h4 className="site-title site-title-medium">
                    Mobile Apps design
                  </h4>
                  <p className="service-item-content">
                    I throw myself down among the tall grass by the stream as
                    llie close to the earth.
                  </p>
                  <a href="#" className="icon-wrapper">
                    <FaArrowRightLong size={30} />
                  </a>
                </div>
              </div>
              <div className="column column-4">
                <div className="service-item">
                  <div className="service-item-image mb-30">
                    <IoPhonePortraitSharp size={60} color="red" />
                  </div>

                  <h4 className="site-title site-title-medium">
                    Mobile Apps design
                  </h4>
                  <p className="service-item-content">
                    I throw myself down among the tall grass by the stream as
                    llie close to the earth.
                  </p>
                  <a href="#" className="icon-wrapper">
                    <FaArrowRightLong size={30} />
                  </a>
                </div>
              </div>
              <div className="column column-4">
                <div className="service-item">
                  <div className="service-item-image mb-30">
                    <IoPhonePortraitSharp size={60} color="red" />
                  </div>

                  <h4 className="site-title site-title-medium">
                    Mobile Apps design
                  </h4>
                  <p className="service-item-content">
                    I throw myself down among the tall grass by the stream as
                    llie close to the earth.
                  </p>
                  <a href="#" className="icon-wrapper">
                    <FaArrowRightLong size={30} />
                  </a>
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
