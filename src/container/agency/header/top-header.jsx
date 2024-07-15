import { Link } from "gatsby"
import React from "react"
import { IoMdCall } from "react-icons/io"
import { SiMinutemailer } from "react-icons/si"

const TopHeader = React.memo(
  ({ icons }) => {
    let keys = ["facebook", "twitter", "gplus"]
    return (
      <div className="header-area top-header-area">
        <div className="top-header-area-section-one">
          <div className="call-for-help">
            <IoMdCall size={25} color="#dd131a" aria-hidden="true"/>
            Call for help: (+09)555 234-8765
          </div>
          <div className="mail-to-us">
            <SiMinutemailer size={25} color="#dd131a" aria-hidden="true"/>
            Mail to us: contact@klane.com
          </div>
        </div>
        <div className="top-header-area-section-two">
          {keys.map((key, index) => {
            let IconComponent = icons[key]
            return (
              <Link key={`keys${index}`} to="/" className="header-icon-wrapper" tabIndex="0" arial-label={key+'-icon'}
              rel="noopener noreferrer"
              >
                {IconComponent}
              </Link>
            )
          })}
        </div>
      </div>
    )
  }
)

export default TopHeader
