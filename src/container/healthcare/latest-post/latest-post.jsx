import React from "react"
import LatestBlogStyle from "./latest-post.style"
import LatestPostItem from "./latest-post-item/latest-post-item"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function LatestBlog() {
  const data = useStaticQuery(graphql`
    query healthcareBlog {
      allHealthcareJson {
        edges {
          node {
            healthcareBlogs {
              animationAttribute
              author
              content
              description
              date
              link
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

  const {healthcareBlogs} = data.allHealthcareJson.edges[0].node;

  return (
    <LatestBlogStyle>
      <div className="site-section site-blog-section">
        <div className="wrapper">
              <header className="section-header section-header-center">
                <span className="sub-title"> UPDATE NEWS AND BLOGS</span>
                <h2 className="site-title site-title-big">
                  Recent Articles And News
                </h2>
              </header>
          <div className="column-row">
            {healthcareBlogs &&
              healthcareBlogs.map(
                (
                  {
                    title,
                    link,
                    date,
                    author,
                    tags,
                    image,
                    content,
                    animationAttribute,
                    description
                  },
                  index
                ) => {
                  const newImage = getImage(image.childImageSharp);
                  return (
                    <LatestPostItem
                      key={`blog-item-${index}`}
                      index={index}
                      animationAttribute={animationAttribute}
                      image={newImage}
                      tags={tags}
                      author={author}
                      date={date}
                      title={title}
                      content={content}
                      link={link}
                      description={description}
                    />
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
