import React from "react"
import EventStyle from "./events.style"
import EventOne from "../../../common/assets/images/crypto/events/event-image-one.webp"
import { Link } from "gatsby"
import { FaMapLocationDot } from "react-icons/fa6"
import { IoTimeOutline } from "react-icons/io5"
import { MdOutlineDateRange } from "react-icons/md"
import { GoArrowUpRight } from "react-icons/go"
import EventItem from "./event-item/event-item.jsx";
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
                <EventItem
                  image={EventOne}
                  location="New York, USA"
                  title="Token Launch 202X Unveiling the Future of Finance"
                  date="24/08/2024"
                  time="9:00 AM"
                  buttonText="Find out more"
                  link="/"
                />
              </div>
              <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <EventItem
                  image={EventOne}
                  location="New York, USA"
                  title="Token Launch 202X Unveiling the Future of Finance"
                  date="24/08/2024"
                  time="9:00 AM"
                  buttonText="Find out more"
                  link="/"
                />
              </div>
              <div className="column column-4 column-sm-6 column-xs-12">
              <EventItem
                  image={EventOne}
                  location="New York, USA"
                  title="Token Launch 202X Unveiling the Future of Finance"
                  date="24/08/2024"
                  time="9:00 AM"
                  buttonText="Find out more"
                  link="/"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </EventStyle>
  )
}

export default Events
