import { Link } from "gatsby"
import React from "react"
import { IoMdCall } from "react-icons/io"
import { SiMinutemailer } from "react-icons/si"
import ContactSpan from "./contact-span/contact-span"

const TopHeader = React.memo(({ icons }) => {
  let keys = ["facebook", "twitter", "gplus"]
  return (
    <div className="header-area top-header-area">
      <div className="top-header-area-section-one">
        <ContactSpan
          className="call-for-help"
          icon={<IoMdCall size={25} color="#dd131a" aria-hidden="true" />}
          content="Call for help: (+09)555 234-8765"
        />
        <ContactSpan
          className="mail-to-us"
          icon={<SiMinutemailer size={25} color="#dd131a" aria-hidden="true" />}
          content="Mail to us: contact@klane.com"
        />
      </div>
      <div className="top-header-area-section-two">
        {keys.map((key, index) => {
          let IconComponent = icons[key]
          return (
            <Link
              key={`keys${index}`}
              to="/"
              className="header-icon-wrapper"
              tabIndex="0"
              arial-label={key + "-icon"}
              rel="noopener noreferrer"
            >
              {IconComponent}
            </Link>
          )
        })}
      </div>
    </div>
  )
})

export default TopHeader
