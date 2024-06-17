import React from "react"
import BlogImg from '../../../common/assets/images/hosting/contact-us/contact-us.jpg';

function BlogItem() {
  return (
    <div className="column column-4">
      <div className="blog-item-wrapper">
        <div className="blog-item">
          <div className="blog-thumbnail">
            <a href="#">
              <img src={BlogImg} />
            </a>
          </div>
          <h3>
            <a href="">First Post Title</a>
          </h3>
          <p className="blog-meta">
            <span className="published-at">June 16, 2024</span>
            in
            <a href="#">Wordpress</a>|
            <span className="comments-number">
              <a href="#">0 comments</a>
            </span>
          </p>
          <a className="view-post">View Full Post</a>
        </div>
      </div>
    </div>
  )
}

export default BlogItem
