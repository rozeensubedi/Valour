import React from "react"
import {  Link } from "gatsby"

import { FaCalendarAlt, FaRegCommentAlt } from "react-icons/fa"

function BlogItem({title, index, image, tags, title, date, comments}) {
  return (
    <div
      className="column column-4 column-sm-6 column-xs-12 mb-sm-30"
    >
      <div className="blog-section-content">
        <div className="blog-content-image">
          <img src={image.images.fallback.src} alt={`${title}-${index}`} />
          <div className="blog-content-category">{tags[0]}</div>
        </div>
        <div className="blog-content-detail">
          <div className="blog-content-meta mb-15">
            <Link to="/" aria-label={`Read more about ${title}`}>
              <FaCalendarAlt />
              {date}
            </Link>
            <Link to="/" aria-label={`Read more comments on ${title}`}>
              <FaRegCommentAlt />
              {comments}
            </Link>
          </div>
          <h3 className="site-title site-title-small">{title}</h3>
        </div>
      </div>
    </div>
  )
}

export default BlogItem
