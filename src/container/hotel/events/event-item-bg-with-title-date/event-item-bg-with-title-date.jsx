import React from "react"
import EventDateContentStyle from "./event-item-bg-with-title-date.style"

function EventDateContent({image, title, date}) {
  return (
    <EventDateContentStyle>
      <div className="event-date-content">
        <div className="event-date-image">
          <img src={image} alt={`Event: ${title}`} loading="lazy"/>
        </div>
        <div className="event-date-details">
            <span className="event-item-date">{date}</span>
            <h3 className="site-title site-title-medium">{title}</h3>
        </div>
      </div>
    </EventDateContentStyle>
  )
}

export default EventDateContent
