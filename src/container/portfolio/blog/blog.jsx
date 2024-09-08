import React from "react"
import { graphql, Link, useStaticQuery } from "gatsby"
import BlogStyle from "./blog.style"
import { FaCalendarAlt, FaRegCommentAlt } from "react-icons/fa"
import { getImage } from "gatsby-plugin-image"

function Blog() {
  const data = useStaticQuery(graphql`
    query portfolioBlogs {
      allPortfolioJson {
        edges {
          node {
            portfolioBlogs {
              comments
              date
              tags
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

  const { portfolioBlogs } = data.allPortfolioJson.edges[0].node

  return (
    <BlogStyle>
      <div className="site-section site-blog-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">what's stories on</span>
            <h2 className="site-title site-title-big">Latest News & Blogs</h2>
            <div className="section-subtitle">
              We put your ideas and thus your wishes in the form of a unique web
              project that inspires you and you customers.
            </div>
          </header>
          <div className="column-row">
            {portfolioBlogs &&
              portfolioBlogs.map(
                ({ comments, date, tags, title, image }, index) => {
                  const newImage = getImage(image.childImageSharp)
                  return (
                    <div
                      key={`${title}-${index}`}
                      className="column column-4 column-sm-6 column-xs-12 mb-sm-30"
                    >
                      <div className="blog-section-content">
                        <div className="blog-content-image">
                          <img
                            src={newImage.images.fallback.src}
                            alt={`${title}-${index}`}
                          />
                          <div className="blog-content-category">{tags[0]}</div>
                        </div>
                        <div className="blog-content-detail">
                          <div className="blog-content-meta mb-15">
                            <Link to="/">
                              <FaCalendarAlt />
                              {date}
                            </Link>
                            <Link to="/">
                              <FaRegCommentAlt />
                              {comments}
                            </Link>
                          </div>
                          <h3 className="site-title site-title-small">
                            {title}
                          </h3>
                        </div>
                      </div>
                    </div>
                  )
                }
              )}
          </div>
        </div>
      </div>
    </BlogStyle>
  )
}

export default Blog
