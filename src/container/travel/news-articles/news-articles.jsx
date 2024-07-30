import React from "react"
import NewsArticlesSectionStyle from "./news-articles.style"
import NewsArticleItem from "./news-article-item/news-article-item"

function NewsArticles() {
  return (
    <NewsArticlesSectionStyle>
      <div className="wrapper">
        <h3 className="site-title site-title-big">Latest News & Articles</h3>
        <p className="article-heading-paragraph mb-40">
          Stay informed with our latest news and articles, delivering
          up-to-the-minute updates and insightful content to keep you ahead in
          the world of travel and exploration
        </p>
        <div className="column-row news-and-articles">
          <div className="column column-4 column-md-6 column-sm-12">
           <NewsArticleItem/>
          </div>
          <div className="column column-4 column-md-6 column-sm-12">
           <NewsArticleItem/>
          </div>
          <div className="column column-4 column-md-6 column-sm-12">
           <NewsArticleItem/>
          </div>
        </div>
      </div>
    </NewsArticlesSectionStyle>
  )
}

export default NewsArticles
