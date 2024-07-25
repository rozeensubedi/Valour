import React from "react"
import EventItemBlogStyle from "./event-item-blog.style"
import SpaImage from "../../../../common/assets/images/hotel/event/event-image-one.webp"

function EventItemBlog({image, date, title, content}) {
  return (
    <EventItemBlogStyle>
      <div className="event-blog-content">
        <div className="event-blog-image">
          <img src={image} />
        </div>
        <div className="event-blog-details">
          <span className="event-item-date">{date}</span>
          <h3 className="site-title site-title-medium">
            <strong>{title}</strong>
          </h3>
          <p>
            {content}
          </p>
          <a className="even-button" href="#">
            <strong> View Full Post</strong>
          </a>
        </div>
      </div>
    </EventItemBlogStyle>
  )
}

export default EventItemBlog
