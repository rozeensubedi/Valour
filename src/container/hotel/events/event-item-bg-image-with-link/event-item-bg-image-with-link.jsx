import React from "react"
import EventItemBgImageWithLinkStyle from "./event-item-bg-image-with-link.style"
import SpaImage from "../../../../common/assets/images/hotel/spa-service.jpg"
import { FaLink } from "react-icons/fa"

function EventItemBgImageWithLink() {
  return (
    <EventItemBgImageWithLinkStyle>
      <div className="event-link-blog">
        <div className="event-link-image">
          <img src={SpaImage} />
        </div>
        <div className="event-link-content">
          <h3 className="site-title site-title-medium">
            <a href="#">www.nicdark.com</a>
          </h3>
          <FaLink color="#fff" size={30} />
        </div>
      </div>
    </EventItemBgImageWithLinkStyle>
  )
}

export default EventItemBgImageWithLink
