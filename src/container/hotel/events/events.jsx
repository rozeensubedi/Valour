import React from "react"
import EventStyle from "./events.style"
import SpaImage from "../../../common/assets/images/hotel/spa-service.jpg"
import EventItemBlog from "./event-item-blog/event-item-blog"
import EventItemBgWithTitleDate from "./event-item-bg-with-title-date/event-item-bg-with-title-date"
import EventLinkContent from "./event-link-content/event-item-bg-image-with-link"
import EventDateContent from "./event-item-bg-with-title-date/event-item-bg-with-title-date"

function Events() {
  return (
    <EventStyle>
      <div className="site-section site-event-section">
        <div className="wrapper">
          <div className="header-wrapper text-center mb-40">
            <span className="sub-title">Hotel News & Events</span>
            <h2 className="site-title site-title-large">Stay Tuned</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc orci
              nisl, tempus ut sem a, scelerisque sollicitudin arcu.
            </p>
          </div>
          <div className="event-section-content">
            <div className="column-row">
              <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
                <div className="mb-30">
                  <EventItemBlog />
                </div>
                <EventLinkContent />
              </div>
              <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
                <div className="mb-30">
                  <EventLinkContent />
                </div>
                <EventItemBlog />
              </div>
              <div className="column column-4 column-sm-6 column-xs-12">
                <div className="first-section mb-30">
                  <EventDateContent />
                </div>
                <div className="second-section">
                  <EventDateContent />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </EventStyle>
  )
}

export default Events
