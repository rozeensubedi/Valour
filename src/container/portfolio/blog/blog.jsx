import React from "react"
import { graphql, useStaticQuery } from "gatsby"
import BlogStyle from "./blog.style"
import { getImage } from "gatsby-plugin-image"
import BlogItem from "./blog-item/blog-item"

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
                    <BlogItem
                    key={`${title}-${index}`}

                      title={title}
                      index={index}
                      image={newImage}
                      tags={tags}
                      date={date}
                      comments={comments}
                    />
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
