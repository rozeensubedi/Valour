import React from "react"
import "../assets/css/blog-detail.css"
import RecentPosts from "./blog-sidebar-recent-posts"
import BlogSidebarRecentComments from "./blog-sidebar-recent-comments"

function BlogDetailContent({ title, children, blogs, imageSrc }) {
  console.log(imageSrc);
  return (
    <>
        <div className="blog-page-content">
          <div className="wrapper">
            <div className="column-row">
              <div className="column column-8 column-sm-12">
                <div className="blog-content-image mb-20">
                  <img src={imageSrc} alt={`${title}-blog`}></img>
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
                 <RecentPosts blogs={blogs}/>
                  <BlogSidebarRecentComments/>
                </div>
              </div>
            </div>
          </div>
        </div>
    </>
  )
}

export default BlogDetailContent
