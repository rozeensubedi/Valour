import React from "react"
import LatestBlogStyle from "./latest-blog.style"

import { FaRegCalendarAlt } from "react-icons/fa"
import { GoComment } from "react-icons/go"
import { graphql, Link, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"
function LatestBlog({ blogs }) {
  const data = useStaticQuery(graphql`
    query charityLatestBlog {
      allCharityJson {
        edges {
          node {
            charityBlogs {
              date
              description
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

  const { charityBlogs } = data.allCharityJson.edges[0].node

  return (
    <LatestBlogStyle id="blog">
      <div className="site-section site-blog-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-40">
              <header className="section-header">
                <span className="sub-title">Blog & news</span>
                <h2 className="site-title site-title-large">
                  Latest News Blog Articles & Tips
                </h2>
                <div className="section-subtitle">
                  Course of study directed toward to persons seeking to become
                  physicians the knowledge and skills required for the
                  prevention and treatment of disease.
                </div>
              </header>
              <Link to="/" className="button button-rounded-medium">
                Learn More
              </Link>
            </div>
            {charityBlogs &&
              charityBlogs.map(
                ({ title, date, description, link, image }, index) => {
                  const newImage = getImage(image.childImageSharp)
                  return (
                    <div
                      key={`${title}-${index}`}
                      className="column column-4 column-sm-6 column-xs-12 mb-sm-30"
                    >
                      <div className="blog-content-detail">
                        <div className="blog-content-image">
                          <img
                            src={newImage.images.fallback.src}
                            alt={`Image for blog post titled ${title}`}
                          />
                        </div>
                        <div className="blog-content-info">
                          <div className="blog-date-comment">
                            <div
                              className="blog-date"
                              aria-label={`Date of blog post ${title}`}
                            >
                              <span>
                                <FaRegCalendarAlt size={18} />
                              </span>
                              <span>{date}</span>
                            </div>
                            <div
                              className="blog-comment"
                              aria-label={`Number of comments on blog post ${title}`}
                            >
                              <span>
                                <GoComment size={18} />
                              </span>
                              <span>0 Comments</span>
                            </div>
                          </div>
                          <h3 className="site-title site-title-small">
                            {title}
                          </h3>
                          <p>{description}</p>
                          <Link className="button" to={"/"}>
                            Read more
                          </Link>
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
