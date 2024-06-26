import React from "react"
import CategoriesStyle from "./categories.style"
import { FaRegCalendarAlt } from "react-icons/fa"
import { FaLocationDot } from "react-icons/fa6"
import { FaUserDoctor } from "react-icons/fa6"


function Categories() {
  return (
    <CategoriesStyle>
      <div className="site-section site-categories-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4 column-sm-6 column-xs-12">
              <div className="categories-section-content">
                <div className="categories-image">
                  <FaRegCalendarAlt />
                </div>
                <div className="categories-detail">
                  <h3 className="site-title site-title-medium">
                    Schedule Hours
                  </h3>
                  <div className="categories-detail-info">
                    <ul>
                      <li>
                        <span>Monday – Friday</span>
                        <span>08:00 - 18:00</span>
                      </li>
                      <li>
                        <span>Saturday</span>
                        <span>09:30 - 17:30</span>
                      </li>
                      <li>
                        <span>Sunday</span>
                        <span>09:00 - 15:30</span>
                      </li>
                      <li>
                        <span>24/7 Service Available</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="column column-4 column-sm-6 column-xs-12">
              <div className="categories-section-content">
                <div className="categories-image">
                  <FaLocationDot />
                </div>
                <div className="categories-detail">
                  <h3 className="site-title site-title-medium">Our Location</h3>
                  <div className="categories-detail-info">
                    <p>
                      Search our locations to find the one nearest you Get the
                      answers and assurance you deserve with accuracy you can
                      trust.
                    </p>
                    <button>Get DIRECTIONS</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="column column-4 column-sm-6 column-xs-12">
              <div className="categories-section-content">
                <div className="categories-image">
                  <FaUserDoctor />
                </div>
                <div className="categories-detail">
                  <h3 className="site-title site-title-medium">
                    Emergency Service
                  </h3>
                  <div className="categories-detail-info">
                    <p>
                      Our Location Emergency Medical Services, more commonly
                      known as EMS, is a system that responds
                    </p>
                  </div>
                  <div className="categories-info-contact">
                    <div className="contact-info">
                      <FaUserDoctor />
                    </div>
                    <div className="contact-number">
                      <span className="title">Emergency Cases</span>
                      <span className="number">1-800-123-4560</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CategoriesStyle>
  )
}

export default Categories
