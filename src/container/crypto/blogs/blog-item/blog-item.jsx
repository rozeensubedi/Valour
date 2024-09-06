import { Link } from "gatsby"
import React from "react"
import { FaMapLocationDot } from "react-icons/fa6"
import {  IoTimeOutline } from "react-icons/io5"
import { MdOutlineDateRange } from "react-icons/md"
import { GoArrowUpRight } from "react-icons/go"
function BlogItem({image, location, title, date, time, buttonText, link}) {
  return (
    <div className="event-section-content">
      <img src={image.images.fallback.src} alt="Event Info" loading="lazy"/>
      <div className="event-content-detail">
        <div className="event-location mb-20">
          <FaMapLocationDot size={20} color="#c1c7de" />
          <span>{location}</span>
        </div>
        <h3 className="site-title site-title-small mb-20">
          {title}
        </h3>
        <div className="event-time-date mb-20">
          <span>
            <MdOutlineDateRange />
            {date}
          </span>
          <span>
            <IoTimeOutline />
            {time}
          </span>
        </div>
        <div className="event-content-button text-center">
          <Link to={link} className="button button-block button-rounded-medium">
            <span date-text="Find our more">{buttonText}</span>{" "}
            <GoArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default BlogItem
