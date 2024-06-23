import React from "react"
import { IoMdCall } from "react-icons/io"
import { SiMinutemailer } from "react-icons/si"

function TopHeader({ icons }) {
  let keys = ["facebook", "twitter", "gplus"]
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
        {keys.map((key, index) => {
          let IconComponent = icons[key]
          return (
            <a key={`keys${index}`} href="#" className="header-icon-wrapper" arial-label={key+'-icon'}>
              {IconComponent}
            </a>
          )
        })}
      </div>
    </div>
  )
}

export default TopHeader
