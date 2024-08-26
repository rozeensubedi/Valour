import React from "react"
import NewsArticlesSectionStyle from "./news-articles.style"
import NewsArticleItem from "./news-article-item/news-article-item"

function NewsArticles({ blogs }) {
  return (
    <NewsArticlesSectionStyle id="blog">
      <div className="site-section site-blog-section">
        <div className="wrapper">
          <div className="column-row mb-40">
            <div className="column column-5 column-sm-12">
              <span className="sub-title">Blog & news</span>
              <h3 className="site-title site-title-big">
                Stay Updated with Our Latest News and Blog Posts
              </h3>
            </div>
            <div className="column column-7 column-sm-12">
              <p>
                Keep up with the latest updates and insightful articles from our
                blog. We provide timely news and expert content to help you stay
                ahead in the world of travel and exploration.
              </p>
            </div>
          </div>
          <div className="column-row">
            {blogs &&
              blogs.map(
                ({ title, content, date, author, image, link }, index) => {
                  return (
                    <div
                      key={`blog-article-${index}`}
                      className="column column-4 column-sm-6 column-xs-12 mb-sm-30"
                    >
                      <NewsArticleItem
                        title={title}
                        content={content}
                        date={date}
                        author={author}
                        image={image}
                        link={link}
                      />
                    </div>
                  )
                }
              )}
          </div>
        </div>
      </div>
    </NewsArticlesSectionStyle>
  )
}

export default NewsArticles
