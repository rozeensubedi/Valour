import React from "react"
import BlogStyle from "./blogs.style.js"
import BlogItem from "./blog-item/blog-item.jsx"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function Blogs() {
  const data = useStaticQuery(graphql`
    query cryptoBlog {
      allCryptoJson {
        edges {
          node {
            cryptoBlogItems {
              date
              link
              location
              time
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

  const { cryptoBlogItems } = data.allCryptoJson.edges[0].node

  return (
    <BlogStyle>
      <div className="site-section site-events-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <h2 className="site-title site-title-big">Latest Blog Posts</h2>
            <div className="section-subtitle">
              Stay updated with the latest insights and developments in the
              cryptocurrency world. Our blog covers trends, tips, and news to
              keep you informed and ahead of the curve.
            </div>
            <p></p>
          </header>
          <div className="events-content-wrapper">
            <div className="column-row">
              {cryptoBlogItems &&
                cryptoBlogItems.map(
                  ({ title, location, date, time, link, image }, index) => {
                    const newImage = getImage(image.childImageSharp)
                    return (
                      <div
                        key={`${title}-${index}`}
                        className="column column-4 column-sm-6 column-xs-12 mb-sm-30"
                      >
                        <BlogItem
                          image={newImage}
                          location={location}
                          title={title}
                          date={date}
                          time={time}
                          buttonText="Find out more"
                          link={link}
                        />
                      </div>
                    )
                  }
                )}
            </div>
          </div>
        </div>
      </div>
    </BlogStyle>
  )
}

export default Blogs
