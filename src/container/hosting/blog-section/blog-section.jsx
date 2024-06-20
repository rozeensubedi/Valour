import React from "react"
import { BlogStyleWrapper } from "./blog-section.style"
import BlogItem from "./blog-item"

function BlogSection({blogItems}) {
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
            {blogItems.map(({image, link, title, publishedAt, cat, commentsCount, buttonText}, index)=>{
              console.log(commentsCount)
              return <BlogItem
              key={index}
              image={image}
              link={link}
              title={title}
              publishedAt={publishedAt}
              cat={cat}
              commentsCount={commentsCount}
              buttonText={buttonText}
              />
            })}
           
          </div>
        </div>
      </div>
    </BlogStyleWrapper>
  )
}

export default BlogSection
