import React from "react"
import EventStyle from "./events.style"
import EventOne from "../../../common/assets/images/crypto/events/event-1.jpg"
import { Link } from "gatsby"

function Events() {
  return (
    <EventStyle>
      <div className="site-section">
        <div className="wrapper">
          <h3>Upcoming Events</h3>
          <div className="events-wrapper">
            <div className="column-row">
              <div className="column column-4">
                <div className="event-item">
                  <img src={EventOne} />
                  <div className="event-content">
                    <div className="event-location">
                      Icon <span>New York, USA</span>
                    </div>
                    <h4 className="event-title">
                      <Link to="/">
                        Token Launch 202X Unveiling the Future of Finance
                      </Link>
                    </h4>
                    <div className="column-row">
                      <div className="column column-6">
                       <div className=" event-time event-date">
                       Icon <span>24/08/2024</span>
                       </div>
                      </div>
                      <div className="column column-6">
                        <div className="event-time event-hours">
                        Icon <span>9:00 AM - 12: 00 AM</span>
                        </div>
                      </div>
                      <Link to="/">Find out more Icon</Link>
                    </div>
                  </div>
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
