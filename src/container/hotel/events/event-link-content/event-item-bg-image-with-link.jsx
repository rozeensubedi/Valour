import React from "react"
import EventLinkContentStyle from "./event-item-bg-image-with-link.style"

function EventLinkContent({image, text, icon, link}) {
  return (
    <EventLinkContentStyle>
      <div className="event-link-content">
        <div className="event-link-image">
          <img src={image} />
        </div>
        <div className="event-link-details">
          <h3 className="site-title site-title-medium">
            <a href={link}>{text}</a>
          </h3>
          {icon}
        </div>
      </div>
    </EventLinkContentStyle>
  )
}

export default EventLinkContent
