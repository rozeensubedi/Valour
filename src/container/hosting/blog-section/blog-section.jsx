import React from "react"
import { BlogStyleWrapper } from "./blog-section.style"
import BlogItem from "./blog-item"

function BlogSection() {
  return (
    <BlogStyleWrapper>
      <div className="site-section site-blog-section">
        <div className="wrapper">
          <div className="column-row mb-10">
            <div className="column column-12 text-center">
              <h2 className="site-title site-title-big">
                The News From Our Blog
              </h2>
              <p>Stay up to date with our most recent news and updates</p>
            </div>
          </div>
          <div className="column-row">
            <BlogItem />
            <BlogItem />
            <BlogItem />
          </div>
        </div>
      </div>
    </BlogStyleWrapper>
  )
}

export default BlogSection
