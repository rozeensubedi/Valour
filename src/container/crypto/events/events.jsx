import React from "react"
import EventStyle from "./events.style"
import EventOne from "../../../common/assets/images/crypto/events/event-1.jpg"
import { Link } from "gatsby"
import { IoLocationOutline, IoTimeOutline } from "react-icons/io5"
import { MdOutlineDateRange } from "react-icons/md"
import { GoArrowUpRight } from "react-icons/go"

function Events() {
  return (
    <EventStyle>
      <div className="site-section">
        <div className="wrapper">
          <h3 className="site-title site-title-big mb-50">Upcoming Events</h3>
          <div className="events-wrapper">
            <div className="column-row">
              <div className="column column-4 column-md-6 column-sm-12">
                <div className="event-item">
                  <img src={EventOne} />
                  <div className="event-content">
                    <div className="column-row">
                      <div className="column column-6">
                        <div className="event-location">
                          <IoLocationOutline size={20} color="#c1c7de" />
                          <span>New York, USA</span>
                        </div>
                      </div>
                      <div className="column column-6">
                        <div className="event-time-wrapper">
                          <div className=" event-time event-date">
                            <MdOutlineDateRange />
                            <span>24/08/2024</span>
                          </div>
                          <div className="event-time event-hours">
                            <IoTimeOutline />
                            <span>9:00 AM </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <h4 className="event-title">
                      <Link to="/">
                        Token Launch 202X Unveiling the Future of Finance
                      </Link>
                    </h4>
                    <div className="column-row">
                      <Link to="/" className="button find-out-more">
                        <span date-text="Find our more">Find out more</span>{" "}
                        <GoArrowUpRight size={25} />
                      </Link>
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
