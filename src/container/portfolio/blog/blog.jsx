import React from "react"
import BlogStyle from "./blog.style"
import BlogItemOne from "../../../common/assets/images/portfolio/blogs/blog-1.jpg"

function Blog() {
  return (
    <BlogStyle>
      <div className="site-section">
        <div className="wrapper">
          <h3 className="site-title site-title-big">Recent Blogs</h3>
          <p className="header-content">
            We put your ideas and thus your wishes in the form of a unique web
            project that inspires you and you customers.
          </p>
          <div className="blogs-wrapper">
            <div className="column-row">
            <div className="column column-4 column-md-6 column-sm-12 mb-20">
                <div className="blog-item">
                  <a href="#"><img src={BlogItemOne} /></a>
                  <div className="blog-item-content">
                    <div className="blog-item-meta">
                      <a href="#" className="date">May 10, 2024</a>
                      <a href="#" className="comment">No Comments</a>
                    </div>
                    <h4 className="site-title site-title-medium">
                     <a href="#"> The Role of Technology In Modern...</a>
                    </h4>
                  </div>
                </div>
              </div>
              <div className="column column-4 column-md-6 column-sm-12  mb-20">
                <div className="blog-item">
                  <a href="#"><img src={BlogItemOne} /></a>
                  <div className="blog-item-content">
                    <div className="blog-item-meta">
                      <a href="#" className="date">May 10, 2024</a>
                      <a href="#" className="comment">No Comments</a>
                    </div>
                    <h4 className="site-title site-title-medium">
                     <a href="#"> The Role of Technology In Modern...</a>
                    </h4>
                  </div>
                </div>
              </div>
              <div className="column column-4 column-md-6 column-sm-12  mb-20">
                <div className="blog-item">
                  <a href="#"><img src={BlogItemOne} /></a>
                  <div className="blog-item-content">
                    <div className="blog-item-meta">
                      <a href="#" className="date">May 10, 2024</a>
                      <a href="#" className="comment">No Comments</a>
                    </div>
                    <h4 className="site-title site-title-medium">
                     <a href="#"> The Role of Technology In Modern...</a>
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BlogStyle>
  )
}

export default Blog
