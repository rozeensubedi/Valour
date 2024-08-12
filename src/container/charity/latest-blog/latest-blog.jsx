import React from "react"
import LatestBlogStyle from "./latest-blog.style"
import BlogImgOne from "../../../common/assets/images/charity/blog/blog-image-one.webp"
import BlogImgTwo from "../../../common/assets/images/charity/blog/blog-image-two.webp"
import { FaRegCalendarAlt } from "react-icons/fa"
import { GoComment } from "react-icons/go"
function LatestBlog() {
  return (
    <LatestBlogStyle>
      <div className="site-section site-blog-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <span className="sub-title">Blog & news</span>
              <h2 className="site-title site-title-large">
                Latest News Blog Articles & Tips
              </h2>
              <p>
                Course of study directed toward to persons seeking to become
                physicians the knowledge and skills required for the prevention
                and treatment of disease.
              </p>
              <a className="site-button" href="">
                Learn More
              </a>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="blog-content-detail">
                <div className="blog-content-image">
                  <img src={BlogImgOne} alt="Blog image" />
                </div>
                <div className="blog-content-info">
                  <div className="blog-date-comment">
                    <div className="blog-date">
                      <span>
                        <FaRegCalendarAlt size={20} />
                      </span>
                      <span>January 22, 2024</span>
                    </div>
                    <div className="blog-comment">
                      <span>
                        <GoComment size={20} />
                      </span>
                      <span>0 Comments</span>
                    </div>
                  </div>
                  <h3 className="site-title site-title-small">
                    Pets Charity’s Latest Initiatives for Animal Well-being!
                  </h3>
                  <p>
                    Learn about our recent projects and initiatives aimed at
                    making a positive
                  </p>
                  <a className="site-button" href="">
                    Read more
                  </a>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="blog-content-detail">
                <div className="blog-content-image">
                  <img src={BlogImgTwo} alt="Blog image" />
                </div>
                <div className="blog-content-info">
                  <div className="blog-date-comment">
                    <div className="blog-date">
                      <span>
                        <FaRegCalendarAlt size={20} />
                      </span>
                      <span>January 22, 2024</span>
                    </div>
                    <div className="blog-comment">
                      <span>
                        <GoComment size={20} />
                      </span>
                      <span>0 Comments</span>
                    </div>
                  </div>
                  <h3 className="site-title site-title-small">
                    Pets Charity’s Latest Initiatives for Animal Well-being!
                  </h3>
                  <p>
                    Learn about our recent projects and initiatives aimed at
                    making a positive
                  </p>
                  <a className="site-button" href="">
                    Read more
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LatestBlogStyle>
  )
}

export default LatestBlog
