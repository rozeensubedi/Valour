import React from "react"
import SpaImage from "../../../../common/assets/images/hotel/event/event-image-two.webp"
import { FaLink } from "react-icons/fa"
import EventLinkContentStyle from "./event-item-bg-image-with-link.style"

function EventLinkContent() {
  return (
    <EventLinkContentStyle>
      <div className="event-link-content">
        <div className="event-link-image">
          <img src={SpaImage} />
        </div>
        <div className="event-link-details">
          <h3 className="site-title site-title-medium">
            <a href="#">www.nicdark.com</a>
          </h3>
          <FaLink color="#fff" size={30} />
        </div>
      </div>
    </EventLinkContentStyle>
  )
}

export default EventLinkContent
