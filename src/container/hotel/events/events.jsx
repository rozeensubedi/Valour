import React from "react"
import EventStyle from "./events.style"
import EventItemBlog from "./event-item-blog/event-item-blog"
import EventLinkContent from "./event-link-content/event-item-bg-image-with-link"
import EventDateContent from "./event-item-bg-with-title-date/event-item-bg-with-title-date"

// Images
import InputPlaceholderSquare from "../../../common/assets/images/placeholder-square.webp";
import InputPlaceholderLandscape from "../../../common/assets/images/placeholder-landscape.webp";
import InputPlaceholderPortrait from "../../../common/assets/images/placeholder-portrait.webp";
import { FaLink } from "react-icons/fa"
import { RiDoubleQuotesL } from "react-icons/ri"

function Events() {
  return (
    <EventStyle aria-labelledby="events-heading">
      <div id="events" className="site-section site-event-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Hotel News & Events</span>
            <h2 className="site-title site-title-big">Stay Tuned</h2>
            <div className="section-subtitle">
                   Discover the latest updates, special events, and exclusive offers from our hotel. Stay informed about what's happening and never miss out on exciting opportunities.

            </div>
          </header>
          <div className="event-section-content">
            <div className="column-row">
              <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
                <div className="mb-30">
                  <EventItemBlog
                    image={InputPlaceholderSquare}
                    date="March 14, 2022"
                    title="Benefits of Swimming"
                    content={`Explore the numerous benefits of swimming, from improving cardiovascular health to enhancing mental well-being.`}

                  />
                </div>
                <EventLinkContent
                  image={InputPlaceholderLandscape}
                  text="www.example.com"
                  icon={<FaLink color="#fff" size={30} />}
                  link="#"
                />
              </div>
              <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
                <div className="mb-30">
                  <EventLinkContent
                    image={InputPlaceholderLandscape}
                    text="Follow Our Luxury Resort"
                    link={"#"}
                    icon={<RiDoubleQuotesL size={30} />}
                  />
                </div>
                <EventItemBlog
                  image={InputPlaceholderSquare}
                  date="March 14, 2022"
                  title="Around Us"
                  content={`Discover what’s happening around our resort, including local attractions and activities. Stay connected and make the most of your visit.`}

                />
              </div>
              <div className="column column-4 column-sm-12 column-xs-12">
                <div className="first-section mb-30">
                  <EventDateContent
                    date="March 14, 2022"
                    title="Relax Zone"
                    image={InputPlaceholderPortrait}
                  />
                </div>
                <div className="second-section">
                  <EventDateContent
                    date="March 14, 2022"
                    title="Daily Walk"
                    image={InputPlaceholderSquare}
                  />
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
