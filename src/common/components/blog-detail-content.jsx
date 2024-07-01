import React from "react"
import "../assets/css/blog-detail.css"
import { blogImg } from "../assets/images/hosting/blog/blog-img.jpg"
import HealthcareLayout from "../../container/healthcare/healthcare-layout"

function BlogDetailContent({ title, children, blogs }) {
  console.log(blogs);
  return (
    <>
      <HealthcareLayout>
        <div className="blog-page-content">
          <div className="wrapper">
            <div className="column-row">
              <div className="column column-8 column-sm-12">
                <div className="blog-content-image mb-20">
                  <img src={blogImg} alt="Blog Content Image"></img>
                </div>
                <div className="blog-content-header">
                  <h3 className="site-title site-title-medium">{title}</h3>
                </div>
                <div className="blog-content-info">{children}</div>
              </div>
              <div className="column column-4 column-sm-12">
                <div className="blog-page-sidebar">
                  <div className="blog-sidebar blog-page-search">
                    <h3 className="site-title site-title-medium mb-30">
                      Search
                    </h3>
                    <form action="" className="search-button">
                      <input type="text" />
                      <button>Search</button>
                    </form>
                  </div>
                  <div className="blog-sidebar blog-recent-post">
                    <h3 className="site-title site-title-medium mb-30">
                      Recent Posts
                    </h3>
                    <ul>
                      {blogs.map((blogItem, index) => {
                       return <li key={`blogs-detail-blog-${index}`}>
                          <h4>
                            <a href={blogItem.link}>{blogItem.title}</a>
                          </h4>
                        </li>
                      })}
                     
                    </ul>
                  </div>
                  <div className="blog-sidebar blog-page-comment">
                    <h3 className="site-title site-title-medium mb-30">
                      Recent Comments
                    </h3>
                    <p>No comments to show.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </HealthcareLayout>
    </>
  )
}

export default BlogDetailContent
