import React, { useState } from "react"

import { IoAddCircleOutline } from "react-icons/io5"
import { IoMdRemoveCircleOutline } from "react-icons/io"

import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"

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

  const addHoverElements = element => {
    let childElement = element.querySelector(".social-links")
    childElement.classList.add("social-links-active")
  }
  const removeHoverElements = element => {
    let childElement = element.querySelector(".social-links")
    childElement.classList.remove("social-links-active")
  }
  return (
    <div
      onMouseEnter={e => {
        e.preventDefault()
        changeExpandSetting(e.currentTarget)
      }}
      className={`column column-2 expandable-image ${
        isExpanded && "expanded-image"
      }`}
      style={{ backgroundImage: `url(${image})` }}
    >
      <div
        className={`expandable-image-content-wrapper  expandable-image-content ${
          isExpanded && "expanded-image"
        }`}
      >
        <p className="expandable-image-content-text">
          Quisque id diam vel quam elementum. Mauris a diam maecenas sed enim
          ut. Tincidunt ornare massa eget egestas purus viverra. Ultrices eros
          in cursus turpis massa tincidunt dui.
        </p>
        <div
          onMouseEnter={e => {
            addHoverElements(e.currentTarget)
          }}
          onMouseLeave={e => {
            removeHoverElements(e.currentTarget)
          }}
          className="expandable-image-content-social-links"
        >
          <div className="social-links">
            <span><FaFacebookF size={30} /></span>
            <span><FaTwitter size={30} /></span>
            <span><FaLinkedinIn size={30} /></span>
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
  )
}

export default ExpandableImage
