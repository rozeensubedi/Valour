import React from "react"
import EventStyle from "./events.style"
import EventOne from "../../../common/assets/images/crypto/events/event-image-one.webp"
import { Link } from "gatsby"
import { FaMapLocationDot } from "react-icons/fa6"
import { IoLocationOutline, IoTimeOutline } from "react-icons/io5"
import { MdOutlineDateRange } from "react-icons/md"
import { GoArrowUpRight } from "react-icons/go"

function Events() {
  return (
    <EventStyle>
      <div className="site-section site-events-section">
        <div className="wrapper">
          <header className="site-header text-center mb-40">
            <h2 className="site-title site-title-big">Latest Blog Posts</h2>
            <p>
              Sed aliquet leo eget accumsan commodo. Phasellus commodo gravida
              vestibulum. Aenean a semper neque, sit.
            </p>
          </header>
          <div className="events-content-wrapper">
            <div className="column-row">
              <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
                <div className="event-section-content">
                  <img src={EventOne} />
                  <div className="event-content-detail">
                    <div className="event-location mb-20">
                      <FaMapLocationDot size={20} color="#c1c7de" />
                      <span>New York, USA</span>
                    </div>
                    <h3 className="site-title site-title-xs-small mb-20">
                      Token Launch 202X Unveiling the Future of Finance
                    </h3>
                    <div className="event-time-date mb-30">
                      <span>
                        <MdOutlineDateRange />
                        24/08/2024
                      </span>
                      <span>
                        <IoTimeOutline />
                        9:00 AM
                      </span>
                    </div>
                    <div className="event-content-button">
                      <Link to="/" className="site-button">
                        <span date-text="Find our more">Find out more</span>{" "}
                        <GoArrowUpRight size={20} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
                <div className="event-section-content">
                  <img src={EventOne} />
                  <div className="event-content-detail">
                    <div className="event-location mb-20">
                      <FaMapLocationDot size={20} color="#c1c7de" />
                      <span>New York, USA</span>
                    </div>
                    <h3 className="site-title site-title-xs-small mb-20">
                      Token Launch 202X Unveiling the Future of Finance
                    </h3>
                    <div className="event-time-date mb-30">
                      <span>
                        <MdOutlineDateRange />
                        24/08/2024
                      </span>
                      <span>
                        <IoTimeOutline />
                        9:00 AM
                      </span>
                    </div>
                    <div className="event-content-button">
                      <Link to="/" className="site-button">
                        <span date-text="Find our more">Find out more</span>{" "}
                        <GoArrowUpRight size={20} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="column column-4 column-sm-6 column-xs-12">
                <div className="event-section-content">
                  <img src={EventOne} />
                  <div className="event-content-detail">
                    <div className="event-location mb-20">
                      <FaMapLocationDot size={20} color="#c1c7de" />
                      <span>New York, USA</span>
                    </div>
                    <h3 className="site-title site-title-xs-small mb-20">
                      Token Launch 202X Unveiling the Future of Finance
                    </h3>
                    <div className="event-time-date mb-30">
                      <span>
                        <MdOutlineDateRange />
                        24/08/2024
                      </span>
                      <span>
                        <IoTimeOutline />
                        9:00 AM
                      </span>
                    </div>
                    <div className="event-content-button">
                      <Link to="/" className="site-button">
                        <span date-text="Find our more">Find out more</span>{" "}
                        <GoArrowUpRight size={20} />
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
