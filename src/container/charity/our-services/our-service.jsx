import React from "react"
import OurServiceStyle from "./our-service.style"
import ServiceOne from "../../../common/assets/images/charity/services/service-1.jpg"
import { FaArrowRightLong } from "react-icons/fa6"

function OurService() {
  return (
    <OurServiceStyle>
      <div className="site-section">
        <div className="wrapper">
          <h3>Our Best Service</h3>
          <div className="services-wrapper">
            <div className="service-item">
              <div className="service-item-normal">
                <img src={ServiceOne} />
                <div className="service-item-content">
                  <h4 className="site-title site-title-medium">
                    Fund Hand Children
                  </h4>
                  <p>
                    With school closedd in nsw ad victoria, and childcare
                    restricted to authorized workers in place
                  </p>
                </div>
                <a href="#" className="read-more">
                  <span>Read More</span>
                  <FaArrowRightLong />
                </a>
              </div>
              <div className="service-item-hover">
                <div className="service-item-hover-container">
                  <img src={ServiceOne} />
                  <div className="service-item-hover-content">
                    <h4 className="site-title site-title-medium">
                      Fund Hand Children
                    </h4>
                    <p>
                      With school closedd in nsw ad victoria, and childcare
                      restricted to authorized workers in place
                    </p>
                    <a href="#" className="read-more">
                    <span>Read More</span>
                    <FaArrowRightLong />
                  </a>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
          <div>
            <span>
              # We Give Donations Poor People Impact on Someone's life
            </span>
            <a href="#" className="button">
              Donate Now
            </a>
          </div>
        </div>
      </div>
    </OurServiceStyle>
  )
}

export default OurService
