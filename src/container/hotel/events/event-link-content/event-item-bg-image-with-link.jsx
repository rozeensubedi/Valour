import React from "react"
import EventLinkContentStyle from "./event-item-bg-image-with-link.style"

function EventLinkContent({image, text, icon, link}) {
  return (
    <EventLinkContentStyle>
      <div className="event-link-content">
        <div className="event-link-image">
          <img src={image} alt={`Events: ${text}`} loading="lazy"/>
        </div>
        <div className="event-link-details">
          <h3 className="site-title site-title-medium">
            <a href={link} aria-label={`View full post: ${text}`}>{text}</a>
          </h3>
          {icon}
        </div>
      </div>
    </EventLinkContentStyle>
  )
}

export default EventLinkContent
