import React from "react"
import {BlogStyleWrapper} from "./blog-section.style"
import BlogItem from "./blog-item/blog-item"

function BlogSection({blogItems}) {
    return (
        <BlogStyleWrapper className="site-section site-blog-section">
            <div className="wrapper">
                <header className="section-header section-header-center">
                    <span className="sub-title">Our Latest Blog Insights</span>
                    <h2 className="site-title site-title-big">
                        Stay Informed with Our Recent Posts
                    </h2>
                    <div className="section-subtitle">
                        Explore our latest blog articles for expert tips, industry news, and valuable insights to
                        enhance your online presence.
                    </div>
                </header>
            </div>
            <div className="wrapper">
                <div className="column-row">
                    {blogItems.map(({image, link, title, publishedAt, cat, commentsCount, buttonText}, index) => {
                        return <BlogItem
                            key={`blogItems${index}`}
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
        </BlogStyleWrapper>
    )
}

export default BlogSection
