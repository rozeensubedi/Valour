import React from "react"
import SpaImage from "../../../../common/assets/images/hotel/spa-service.jpg"
import EventItemBgWithTitleDataStyle from "./event-item-bg-with-title-date.style"

function EventItemBgWithTitleDate() {
  return (
    <EventItemBgWithTitleDataStyle>
      <div className="event-date-content">
        <div className="event-date-image">
          <img src={SpaImage} />
        </div>
        <div className="event-date-details">
            <span className="event-item-date">March 14, 2022</span>
            <h3 className="site-title site-title-medium">Daily Walk</h3>
        </div>
      </div>
    </EventItemBgWithTitleDataStyle>
  )
}

export default EventItemBgWithTitleDate
