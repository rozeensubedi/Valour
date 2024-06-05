import React, { useState } from "react"
import { AgencyServiceStyleWrapper } from "./agency-services.style"
import ServiceOne from "../../../common/assets/images/Service-1.jpg"
import ServiceTwo from "../../../common/assets/images/Service-2.jpg"
import ServiceThree from "../../../common/assets/images/Service-3.jpg"
import ServiceFour from "../../../common/assets/images/Service-4.jpg"
import { IoAddCircleOutline } from "react-icons/io5"
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"

function AgencyServices() {
  const changeExpandSetting = div => {
    const preSelected = document.querySelector(".expanded-image")
    if (preSelected) {
      preSelected.classList.remove("expanded-image")
      let preSelectedChildContent = preSelected.querySelector(
        ".expanded-image-content"
      )
      if (preSelectedChildContent) {
        preSelectedChildContent.classList.remove("expanded-image-content")
      }
    }
    if (div.classList.contains("expandable-image")) {
      div.classList.add("expanded-image")
      let expandedImageContent = div.querySelector(".expandable-image-content")
      if (expandedImageContent) {
        expandedImageContent.classList.add("expanded-image-content")
      }
    } 
    // else if (div.parentNode.classList.contains("expandable-image")) {
    //   div.parentNode.classList.add("expanded-image")
    //   let expandedImageContent = div.parentNode.querySelector(
    //     ".expandable-image-content"
    //   )
    //   if (expandedImageContent) {
    //     expandedImageContent.classList.add("expanded-image-content")
    //   }
    // }
  }

  return (
    <AgencyServiceStyleWrapper>
      <div id="agency-services" className="agency-services-section">
        <div className="agency-services-wrapper">
          <div className="column-row">
            <div className="column column-6">
              <span className="semi-title">AGENCY SERVICES</span>
              <h2 className="agency-services-title">
                Our Strategy & Patented Technology Serve As Our Driving Force.
              </h2>
            </div>
            <div className="column column-6 content-wrapper">
              <div className="agency-services-content">
                Nibh praesent tristique magna sit. Aliquam etiam erat velit
                scelerisque in dictum. Justo donec enim diam vulputate. Leo
                integer malesuada nunc vel.
                <div className="agency-service-widget-container"></div>
              </div>
            </div>
          </div>
          <div className="column-row">
            <div
              onMouseEnter={e => {
                e.preventDefault()
                changeExpandSetting(e.target)
              }}
              className="column column-2 expandable-image expanded-image"
              style={{ backgroundImage: `url(${ServiceOne})` }}
            >
              <div className="expandable-image-content-wrapper  expandable-image-content expanded-image-content">
                <p className="expandable-image-content-text">
                  Quisque id diam vel quam elementum. Mauris a diam maecenas sed
                  enim ut. Tincidunt ornare massa eget egestas purus viverra.
                  Ultrices eros in cursus turpis massa tincidunt dui.
                </p>
                <div className="expandable-image-content-social-links">
                  <div className="social-links">
                    <FaFacebookF size={30}/>
                    <FaTwitter  size={30}/>
                    <FaLinkedinIn  size={30}/>
                  </div>
                  <div className="expandable-image-social-link-btn">
                    <IoAddCircleOutline size={60} />
                  </div>
                </div>
              </div>
              <div className="expandable-image-sidebar">
                Name
                <div></div>
              </div>
            </div>
            <div
              onMouseEnter={e => {
                changeExpandSetting(e.currentTarget)
              }}
              className="column column-2 expandable-image"
              style={{ backgroundImage: `url(${ServiceTwo})` }}
            >
              <div className="expandable-image-content-wrapper  expandable-image-content ">
                <p className="expandable-image-content-text">
                  Quisque id diam vel quam elementum. Mauris a diam maecenas sed
                  enim ut. Tincidunt ornare massa eget egestas purus viverra.
                  Ultrices eros in cursus turpis massa tincidunt dui.
                </p>
                <div className="expandable-image-content-social-links">
                  <div className="social-links">
                    <FaFacebookF  size={30}/>
                    <FaTwitter  size={30} />
                    <FaLinkedinIn  size={30} />
                  </div>
                  <div className="expandable-image-social-link-btn">
                    <IoAddCircleOutline size={60} />
                  </div>
                </div>
              </div>
              <div className="expandable-image-sidebar">
                Name
                <div></div>
              </div>
            </div>
            <div
              onMouseEnter={e => {
                changeExpandSetting(e.currentTarget)
              }}
              className="column column-2 expandable-image"
              style={{ backgroundImage: `url(${ServiceThree})` }}
            >
              <div className="expandable-image-content-wrapper  expandable-image-content">
                <p className="expandable-image-content-text">
                  Quisque id diam vel quam elementum. Mauris a diam maecenas sed
                  enim ut. Tincidunt ornare massa eget egestas purus viverra.
                  Ultrices eros in cursus turpis massa tincidunt dui.
                </p>
                <div className="expandable-image-content-social-links">
                  <div className="social-links">
                    <FaFacebookF  size={30}/>
                    <FaTwitter  size={30}/>
                    <FaLinkedinIn  size={30}/>
                  </div>
                  <div className="expandable-image-social-link-btn">
                    <IoAddCircleOutline size={60} />
                  </div>
                </div>
              </div>
              <div className="expandable-image-sidebar">
                Name
                <div></div>
              </div>
            </div>
            <div
              onMouseEnter={e => {
                changeExpandSetting(e.currentTarget)
              }}
              className="column column-2 expandable-image"
              style={{ backgroundImage: `url(${ServiceFour})` }}
            >
              <div className="expandable-image-content-wrapper expandable-image-content">
                <p className="expandable-image-content-text">
                  Quisque id diam vel quam elementum. Mauris a diam maecenas sed
                  enim ut. Tincidunt ornare massa eget egestas purus viverra.
                  Ultrices eros in cursus turpis massa tincidunt dui.
                </p>
                <div className="expandable-image-content-social-links">
                  <div className="social-links ">
                    <FaFacebookF  size={30}/>
                    <FaTwitter  size={30}/>
                    <FaLinkedinIn  size={30}/>
                  </div>
                  <div className="expandable-image-social-link-btn">
                    <IoAddCircleOutline size={60} />
                  </div>
                </div>
              </div>
              <div className="expandable-image-sidebar">
                Name
                <div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AgencyServiceStyleWrapper>
  )
}

export default AgencyServices
