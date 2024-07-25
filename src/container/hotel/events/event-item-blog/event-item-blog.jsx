import React from "react"
import EventItemBlogStyle from "./event-item-blog.style"
import SpaImage from "../../../../common/assets/images/hotel/event/event-image-one.webp"

function EventItemBlog() {
  return (
    <EventItemBlogStyle>
      <div className="event-blog-content">
        <div className="event-blog-image">
          <img src={SpaImage} />
        </div>
        <div className="event-blog-details">
          <span className="event-item-date">March 14, 2022</span>
          <h3 className="site-title site-title-medium">
            <strong>New Website</strong>
          </h3>
          <p>
            Phasellus enim libero, blandit vel sapien vitae, condimentum
            ultricies magna et. Quisque euismod orci utet.
          </p>
          <a className="even-button" href="#">
            <strong> Read More</strong>
          </a>
        </div>
      </div>
    </EventItemBlogStyle>
  )
}

export default EventItemBlog
