import React from "react"
import LatestBlogStyle from "./latest-post.style"
import { FaRegCalendarAlt } from "react-icons/fa"
import { FaRegUserCircle } from "react-icons/fa"
import BlogImgOne from "../../../common/assets/images/healthcare/blog/blog-img-one.jpg"
import BlogImgTwo from "../../../common/assets/images/healthcare/blog/blog-img-two.jpg"
import BlogImgThree from "../../../common/assets/images/healthcare/blog/blog-img-three.jpg"
import { data } from "../../../common/data/healthcare"

function LatestBlog() {
  const { blogs } = data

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
            {blogs.map(
              ({ title, link, date, author, tags, image, content, animationAttribute }, index) => {
                return (
                  <div key={`blog-item-${index}`} className="column column-4 column-sm-6 column-xs-12 mb-sm-30" data-aos={animationAttribute}>
                    <div className="blog-section-content">
                      <div className="blog-content-image">
                        <img src={image} alt="Blog Section Image"></img>
                        <div className="blog-content-category">
                          <span>
                            <a href={link}>{tags}</a>
                          </span>
                        </div>
                      </div>
                      <div className="blog-content-detail">
                        <div className="blog-content-meta">
                          <span>
                            <FaRegUserCircle />
                            {author}
                          </span>
                          <span>
                            <FaRegCalendarAlt />
                            {date}
                          </span>
                        </div>
                        <h3 className="site-title site-title-medium">
                          {title}
                        </h3>
                        <p>{content}</p>
                        <a href="http://">Read More</a>
                      </div>
                    </div>
                  </div>
                )
              }
            )}
          </div>
        </div>
      </div>
    </LatestBlogStyle>
  )
}

export default LatestBlog
