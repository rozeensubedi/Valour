import React from "react"
import EventItemBlogStyle from "./event-item-blog.style"
import SpaImage from "../../../../common/assets/images/hotel/spa-service.jpg"

function EventItemBlog() {
  return (
    <EventItemBlogStyle>
      <div className="event-item-blog">
        <img src={SpaImage} />
        <div className="event-item-blog-content">
          <span className="event-item-date mb-20">March 14, 2022</span>
          <h3 className="site-title site-title-medium event-item-blog-title"><strong>New Website</strong></h3>
          <p className="event-item-description mb-20">
            Phasellus enim libero, blandit vel sapien vitae, condimentum
            ultricies magna et. Quisque euismod orci utet.
          </p>
          <a className="button" href="#">
           <strong> Read More</strong>
          </a>
        </div>
      </div>
    </EventItemBlogStyle>
  )
}

export default EventItemBlog
