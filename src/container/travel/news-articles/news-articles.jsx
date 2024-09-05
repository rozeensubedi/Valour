import React from "react"
import NewsArticlesSectionStyle from "./news-articles.style"
import NewsArticleItem from "./news-article-item/news-article-item"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function NewsArticles() {
  const data = useStaticQuery(graphql`
    query travelNewsArticles {
      allTravelJson {
        edges {
          node {
            travelBlogs {
              author
              content
              date
              link
              title
              image {
                childImageSharp {
                  gatsbyImageData
                }
              }
            }
          }
        }
      }
    }
  `)

  const { travelBlogs } = data.allTravelJson.edges[0].node

  return (
    <NewsArticlesSectionStyle id="blog">
      <div className="site-section section-spacing-medium site-blog-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-5 column-sm-12">
              <header className="section-header">
                <span className="sub-title">Blog & news</span>
                <h3 className="site-title site-title-big">
                  Stay Updated with Our Latest News and Blog Posts
                </h3>
              </header>
            </div>
            <div className="column column-7 column-sm-12 mb-sm-50">
              <div className="section-subtitle">
                Stay informed with our latest news and articles, delivering
                up-to-the-minute updates and insightful content to keep you
                ahead in the world of travel and exploration
              </div>
            </div>
          </div>
          <div className="column-row">
            {travelBlogs &&
              travelBlogs.map(
                ({ title, content, date, author, image, link }, index) => {
                  const newImage = getImage(image.childImageSharp)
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
                        image={newImage}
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
