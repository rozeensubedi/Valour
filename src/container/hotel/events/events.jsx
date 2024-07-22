import React from "react"
import EventStyle from "./events.style"
import SpaImage from "../../../common/assets/images/hotel/spa-service.jpg"
import EventItemBlog from "./event-item-blog/event-item-blog"
import EventItemBgImageWithLink from "./event-item-bg-image-with-link/event-item-bg-image-with-link"
import EventItemBgWithTitleDate from "./event-item-bg-with-title-date/event-item-bg-with-title-date"

function Events() {
  return (
    <EventStyle>
     <div className="wrapper">
     <div className="events-header">
        <h3 className="semi-title mb-20">Hotel News & Events</h3>
        <h2 className="site-title site-title-big event-title mb-20">
          Stay Tuned
        </h2>
        <p className="event-header-description mb-20">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc orci
          nisl, tempus ut sem a, scelerisque sollicitudin arcu.
        </p>
      </div>
      <div className="event-items">
       <EventItemBlog/>
        <EventItemBgImageWithLink/>
        <EventItemBgWithTitleDate/>
      </div>
     </div>
    </EventStyle>
  )
}

export default Events
