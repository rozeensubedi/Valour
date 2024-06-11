import React from "react"
import { IoMdCall } from "react-icons/io"
import { SiMinutemailer } from "react-icons/si"
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"
import { GrGooglePlus } from "react-icons/gr"


function TopHeader() {
  return (
    <div className="header-area top-header-area">
      <div className="top-header-area-section-one">
        <div className="call-for-help">
          <IoMdCall size={25} color="#dd131a" />
          Call for help: (+09)555 234-8765
        </div>
        <div className="mail-to-us">
          <SiMinutemailer size={25} color="#dd131a" />
          Mail to us: contact@klane.com
        </div>
      </div>
      <div className="top-header-area-section-two">
        <span className="header-icon-wrapper">
          <FaFacebookF />
        </span>
        <span className="header-icon-wrapper">
          <FaTwitter />
        </span>
        <span className="header-icon-wrapper">
          <GrGooglePlus />
        </span>
        <span className="header-icon-wrapper">
          <FaLinkedinIn />
        </span>
      </div>
    </div>
  )
}

export default TopHeader
