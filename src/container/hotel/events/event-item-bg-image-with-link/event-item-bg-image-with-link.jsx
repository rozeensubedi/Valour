import React from "react"
import EventItemBgImageWithLinkStyle from "./event-item-bg-image-with-link.style"
import SpaImage from "../../../../common/assets/images/hotel/spa-service.jpg"

function EventItemBgImageWithLink() {
  return (
    <EventItemBgImageWithLinkStyle>
       <div className="event-item-bg-image-with-link">
          <img src={SpaImage} />
          <div className="event-item-content">
            <h3 className="site-title site-title-medium mb-20">www.nicdark.com</h3>
            <a href="#">Link</a>
          </div>
        </div>

    </EventItemBgImageWithLinkStyle>
  )
}

export default EventItemBgImageWithLink
