import React from "react"
import { BlogStyleWrapper } from "./blog-section.style"
import BlogItem from "./blog-item/blog-item"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function BlogSection() {
  const data = useStaticQuery(graphql`
    query hostingBlog {
      allHostingJson {
        edges {
          node {
            hostingBlogItems {
              buttonText
              cat
              commentsCount
              content
              link
              publishedAt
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

  const { hostingBlogItems } = data.allHostingJson.edges[0].node

  return (
    <BlogStyleWrapper className="site-section site-blog-section">
      <div className="wrapper">
        <header className="section-header section-header-center">
          <span className="sub-title">Our Latest Blog Insights</span>
          <h2 className="site-title site-title-big">
            Stay Informed with Our Recent Posts
          </h2>
          <div className="section-subtitle">
            Explore our latest blog articles for expert tips, industry news, and
            valuable insights to enhance your online presence.
          </div>
        </header>
      </div>
      <div className="wrapper">
        <div className="column-row">
          {hostingBlogItems &&
            hostingBlogItems.map(
              (
                {
                  image,
                  link,
                  title,
                  publishedAt,
                  cat,
                  commentsCount,
                  buttonText,
                  content
                },
                index
              ) => {
                const newImage = getImage(image.childImageSharp)

                return (
                  <BlogItem
                    key={`hostingBlogItems${index}`}
                    image={newImage}
                    link={link}
                    title={title}
                    publishedAt={publishedAt}
                    cat={cat}
                    commentsCount={commentsCount}
                    buttonText={buttonText}
                    content={content}
                  />
                )
              }
            )}
        </div>
      </div>
    </BlogStyleWrapper>
  )
}

export default BlogSection
