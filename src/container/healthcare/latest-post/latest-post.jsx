import React from "react"
import LatestBlogStyle from "./latest-post.style"
import { FaRegCalendarAlt } from "react-icons/fa"
import { FaRegUserCircle } from "react-icons/fa"
import BlogImgOne from "../../../common/assets/images/healthcare/blog/blog-img-one.jpg"
import BlogImgTwo from "../../../common/assets/images/healthcare/blog/blog-img-two.jpg"
import BlogImgThree from "../../../common/assets/images/healthcare/blog/blog-img-three.jpg"

function LatestBlog() {
  return (
    <LatestBlogStyle>
      <div className="site-section site-blog-section">
        <div className="wrapper">
          <div className="column-row mb-40">
            <div className="column column-12">
              <header className="text-center">
                <span className="sub-title"> UPDATE NEWS AND BLOGS</span>
                <h2 className="site-title site-title-big">
                  Recent Articles And News
                </h2>
              </header>
            </div>
          </div>
          <div className="column-row">
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="blog-section-content">
                <div className="blog-content-image">
                  <img src={BlogImgOne} alt="Blog Section Image"></img>
                  <div className="blog-content-category">
                    <span>
                      <a href="http://">Technology</a>
                    </span>
                  </div>
                </div>
                <div className="blog-content-detail">
                  <div className="blog-content-meta">
                    <span>
                      <FaRegUserCircle />
                      Admin
                    </span>
                    <span>
                      <FaRegCalendarAlt />
                      June 11, 2024
                    </span>
                  </div>
                  <h3 className="site-title site-title-medium">
                    Transplantation Techniques & Heart Surgery
                  </h3>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor inci ut labore et dolore magna aliqua.
                    Quis ipsum susp endisse ultrices gravida tempor.
                  </p>
                  <a href="http://">Read More</a>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="blog-section-content">
                <div className="blog-content-image">
                  <img src={BlogImgTwo} alt="Blog Section Image"></img>
                  <div className="blog-content-category">
                    <span>
                      <a href="http://">Education</a>
                    </span>
                  </div>
                </div>
                <div className="blog-content-detail">
                  <div className="blog-content-meta">
                    <span>
                      <FaRegUserCircle />
                      Admin
                    </span>
                    <span>
                      <FaRegCalendarAlt />
                      June 11, 2024
                    </span>
                  </div>
                  <h3 className="site-title site-title-medium">
                    Health case study uncovers insight
                  </h3>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor inci ut labore et dolore magna aliqua.
                    Quis ipsum susp endisse ultrices gravida tempor.
                  </p>
                  <a href="http://">Read More</a>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="blog-section-content">
                <div className="blog-content-image">
                  <img src={BlogImgThree} alt="Blog Section Image"></img>
                  <div className="blog-content-category">
                    <span>
                      <a href="http://">Medical</a>
                    </span>
                  </div>
                </div>
                <div className="blog-content-detail">
                  <div className="blog-content-meta">
                    <span>
                      <FaRegUserCircle />
                      Admin
                    </span>
                    <span>
                      <FaRegCalendarAlt />
                      June 11, 2024
                    </span>
                  </div>
                  <h3 className="site-title site-title-medium">
                    Telehealth 101: A Beginner’s Guide for Families
                  </h3>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor inci ut labore et dolore magna aliqua.
                    Quis ipsum susp endisse ultrices gravida tempor.
                  </p>
                  <a href="http://">Read More</a>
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
