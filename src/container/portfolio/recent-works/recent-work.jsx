import React from "react"
import RecentWorkStyle from "./recent-work.style"
import { MdArrowOutward } from "react-icons/md"
import { graphql, Link, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function RecentWork() {
  const data = useStaticQuery(graphql`
    query portfolioRecentWorks {
      allPortfolioJson {
        edges {
          node {
            portfolioRecentWorks {
              description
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

  const { portfolioRecentWorks } = data.allPortfolioJson.edges[0].node

  return (
    <RecentWorkStyle id="#work">
      <div className="site-section site-recent-work">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Portfolio</span>
            <h2 className="site-title site-title-big">My recent work</h2>
          </header>
          <div className="column-row">
            {portfolioRecentWorks &&
              portfolioRecentWorks.map(
                ({ description, title, image }, index) => {
                  const newImage = getImage(image.childImageSharp)
                  return (
                    <div
                      key={`${title}-${index}`}
                      className="column column-6 column-sm-12 mb-30"
                    >
                      <div className="recent-work-image">
                        <img
                          src={newImage.images.fallback.src}
                          alt={`${title}-recent-work`}
                        />
                        <div className="recent-work-detail">
                          <div className="recent-work-title">
                            <h3 className="site-title site-title-medium">
                              {title}
                            </h3>
                            <p>{description}</p>
                          </div>
                          <Link to="/" className="recent-work-icon">
                            <MdArrowOutward
                              size={45}
                              color="var(--site-alt-text-color)"
                            />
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
    </RecentWorkStyle>
  )
}

export default RecentWork
