import React, { useState } from "react"

import { IoAddCircleOutline } from "react-icons/io5"
import { PiShareNetworkFill } from "react-icons/pi"

import { FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP, FaWhatsapp } from "react-icons/fa"

function ExpandableImage({ image, isExpanded = false }) {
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
  }

  return (
    <div
      onMouseEnter={e => {
        e.preventDefault()
        changeExpandSetting(e.currentTarget)
      }}
      className={`expandable-image ${isExpanded && "expanded-image"}`}
      style={{ backgroundImage: `url(${image})` }}
    >
      <div
        className={`team-content-detail  expandable-image-content ${
          isExpanded && "expanded-image"
        }`}
      >
        <p>
          Quisque id diam vel quam elementum. Mauris a diam maecenas sed enim
          ut. Tincidunt ornare massa eget egestas purus viverra. Ultrices eros
          in cursus turpis massa tincidunt dui.
        </p>
        <div className="team-social-links">
          <div className="team-social-share">
            <a className="team-social-share-icon team-share-icon-facebook">
              <span>
                <FaFacebookF size={30} />
              </span>
            </a>
            <a className="team-social-share-icon team-share-icon-twitter">
              <span>
                <FaTwitter size={30} />
              </span>
            </a>
            <a className="team-social-share-icon team-share-icon-pinterest">
              <span>
                <FaPinterestP size={30} />
              </span>
            </a>
            <a className="team-social-share-icon team-share-icon-whatsapp span">
              <span>
                <FaWhatsapp size={30} />
              </span>
            </a>
            <a className="team-social-share-icon team-share-icon-linkedin">
              <span>
                <FaLinkedinIn size={30} />
              </span>
            </a>
          </div>
          {/* <div className="expandable-social-link">
            <PiShareNetworkFill size={40} />
          </div> */}
        </div>
      </div>
      <div className="team-person-name">
        <h3 className="site-title site-title-medium">Mitchek Johnson</h3>
        <div></div>
      </div>
    </div>
  )
}

export default ExpandableImage
