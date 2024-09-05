import React from "react"
import { Link } from "gatsby"
import BlogStyle from "./blog.style"
import BlogImgOne from "../../../common/assets/images/portfolio/blog/blog-image-one.webp"
import BlogImgTwo from "../../../common/assets/images/portfolio/blog/blog-image-two.webp"
import BlogImgThree from "../../../common/assets/images/portfolio/blog/blog-image-three.webp"
import { FaCalendarAlt, FaRegCommentAlt } from "react-icons/fa"

function Blog() {
  return (
    <BlogStyle>
      <div className="site-section site-blog-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">what's stories on</span>
            <h2 className="site-title site-title-big">Latest News & Blogs</h2>
            <div className="section-subtitle">
              We put your ideas and thus your wishes in the form of a unique web
              project that inspires you and you customers.
            </div>
          </header>
          <div className="column-row">
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="blog-section-content">
                <div className="blog-content-image">
                  <img src={BlogImgOne} alt="Blog image" />
                  <div className="blog-content-category">design</div>
                </div>
                <div className="blog-content-detail">
                  <div className="blog-content-meta mb-15">
                    <Link to="/">
                      <FaCalendarAlt />
                      May 10, 2024
                    </Link>
                    <Link to="/">
                      <FaRegCommentAlt />
                      No Comments
                    </Link>
                  </div>
                  <h3 className="site-title site-title-small">
                    The Role of Technology in Modern Logistics Management
                  </h3>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="blog-section-content">
                <div className="blog-content-image">
                  <img src={BlogImgTwo} alt="Blog image" />
                  <div className="blog-content-category">design</div>
                </div>
                <div className="blog-content-detail">
                  <div className="blog-content-meta mb-15">
                    <Link to="/">
                      <FaCalendarAlt />
                      May 10, 2024
                    </Link>
                    <Link to="/">
                      <FaRegCommentAlt />
                      No Comments
                    </Link>
                  </div>
                  <h3 className="site-title site-title-small">
                    The Role of Technology in Modern Logistics Management
                  </h3>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12">
              <div className="blog-section-content">
                <div className="blog-content-image">
                  <img src={BlogImgThree} alt="Blog image" />
                  <div className="blog-content-category">design</div>
                </div>
                <div className="blog-content-detail">
                  <div className="blog-content-meta mb-15">
                    <Link to="/">
                      <FaCalendarAlt />
                      May 10, 2024
                    </Link>
                    <Link to="/">
                      <FaRegCommentAlt />
                      No Comments
                    </Link>
                  </div>
                  <h3 className="site-title site-title-small">
                    The Role of Technology in Modern Logistics Management
                  </h3>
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
