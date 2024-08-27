import React from "react"
import LatestBlogStyle from "./latest-blog.style"

import { FaRegCalendarAlt } from "react-icons/fa"
import { GoComment } from "react-icons/go"
import { Link } from "gatsby"
function LatestBlog({ blogs }) {
  return (
    <LatestBlogStyle id="blog">
      <div className="site-section site-blog-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-40">
              <span className="sub-title">Blog & news</span>
              <h2 className="site-title site-title-large">
              Discover Our Latest Articles
              </h2>
              <p>
              Stay updated with our latest blog posts, news articles, and expert tips. Our content covers important topics related to our mission, providing insights and updates to keep you informed and engaged.

              </p>
              <a className="site-button" href="#">
              Explore More
              </a>
            </div>
            {blogs &&
              blogs.map(({title, date, description,link, image}, index) => {
                return (
                  <div key={`${title}-${index}`} className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
                    <div className="blog-content-detail">
                      <div className="blog-content-image">
                      <img src={image} alt={`blog post titled ${title}`} />
                      </div>
                      <div className="blog-content-info">
                        <div className="blog-date-comment">
                        <div className="blog-date" aria-label={`Date of blog post ${title}`}>
                        <span>
                              <FaRegCalendarAlt size={18} />
                            </span>
                            <span>{date}</span>
                          </div>
                          <div className="blog-comment" aria-label={`Number of comments on blog post ${title}`}>
                            <span>
                              <GoComment size={18} />
                            </span>
                            <span>0 Comments</span>
                          </div>
                        </div>
                        <h3 className="site-title site-title-small">
                          {title}
                        </h3>
                        <p>
                          {description}
                        </p>
                        <Link className="site-button" to={'/'}>
                          Read more
                        </Link>
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        </div>
      </div>
    </LatestBlogStyle>
  )
}

export default LatestBlog
