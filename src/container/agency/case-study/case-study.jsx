import React from "react"
import CaseStudyStyle from "./case-study.style"
import { graphql, Link, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function CaseStudy() {
  const data = useStaticQuery(graphql`
    query agencyQueryCaseSTudy {
      allAgencyJson {
        edges {
          node {
            agencyCaseStudy {
              buttonText
              content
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

  const { agencyCaseStudy } = data.allAgencyJson.edges[0].node

  return (
    <CaseStudyStyle>
      <div className="site-section site-case-section">
        <div className="wrapper">
          {agencyCaseStudy &&
            agencyCaseStudy.map(
              ({ buttonText, content, link, tags, title, image }, index) => {
                const newImage = getImage(image.childImageSharp)
                console.log(newImage)

                return (
                  <div
                    key={`${title}-${index}`}
                    className="case-study-item mb-30"
                  >
                    <div className="column-row">
                      <div className="column column-7 column-sm-12 mb-sm-30">
                        <div className="case-study-image">
                          <img
                            src={newImage.images.fallback.src}
                            alt={`Background for ${index}`}
                          />
                        </div>
                      </div>
                      <div className="column column-5 column-sm-12">
                        <div className="case-study-content">
                          <div className="meta-tag">
                            {tags.map((tagItem, tagIndex) => {
                              return (
                                <React.Fragment key={`${tagItem}-${tagIndex}`}>
                                  <a  href="#">
                                    {tagItem}
                                  </a>
                                  {`${tagIndex < tagItem.length - 1 ? "," : ""}`}
                                </React.Fragment>
                              )
                            })}
                          </div>
                          <header className="section-header">
                            <h2 className="site-title site-title-big">
                              <a href="#">{title}</a>
                            </h2>
                            <div className="section-subtitle">{content}</div>
                          </header>
                          <Link
                            to={link}
                            className="button button-big button-outline button-rounded-small"
                          >
                            {buttonText}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              }
            )}
        </div>
      </div>
    </CaseStudyStyle>
  )
}

export default CaseStudy
