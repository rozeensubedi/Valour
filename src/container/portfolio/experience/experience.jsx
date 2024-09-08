import React from "react"
import ExperienceStyle from "./experience.style"
import { graphql, Link, useStaticQuery } from "gatsby"

function Experience() {
  const data = useStaticQuery(graphql`
    query portfolioExperience {
      allPortfolioJson {
        edges {
          node {
            portfolioExperience {
              company
              description
              duration
              jobTitle
            }
            portfolioEducation {
              degree
              description
              gpa
              university
            }
          }
        }
      }
    }
  `)

  const { portfolioExperience, portfolioEducation } =
    data.allPortfolioJson.edges[0].node

  return (
    <ExperienceStyle>
      <div className="site-section site-experience-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">7+ Years of Experience</span>
            <h2 className="site-title site-title-big">My Resume</h2>
          </header>
          <div className="resume-category mb-50">
            <ul>
              <li>
                <Link to="/">Education</Link>
              </li>
              <li>
                <Link to="/">Professional Skills</Link>
              </li>
              <li>
                <Link to="/">Experience</Link>
              </li>
              <li>
                <Link to="/">Interview</Link>
              </li>
            </ul>
          </div>
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-50">
              <div className="experience-section-content">
                <span className="sub-title">1998 - 2010</span>
                <h3 className="site-title site-title-medium">
                  Education Quality
                </h3>
                <div className="experience-content-list">
                  {portfolioEducation &&
                    portfolioEducation.map(
                      ({ degree, description, gpa, university }, index) => {
                        return (
                          <div className="experience-list-detail">
                            <div className="experience-title-date">
                              <div className="experience-title">
                                <h4 className="site-title site-title-small">
                                  {degree}
                                </h4>
                                <span>{university}</span>
                              </div>
                              <div className="experience-date">{gpa}</div>
                            </div>
                            <p>{description}</p>
                          </div>
                        )
                      }
                    )}
                </div>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="experience-section-content">
                <span className="sub-title">2010-present</span>
                <h3 className="site-title site-title-medium">Experience</h3>
                <div className="experience-content-list">
                  {portfolioExperience &&
                    portfolioExperience.map(
                      ({ company, description, duration, jobTitle }, index) => {
                        return (
                          <div
                            key={`${company}-${index}`}
                            className="experience-list-detail"
                          >
                            <div className="experience-title-date">
                              <div className="experience-title">
                                <h4 className="site-title site-title-small">
                                  {jobTitle}
                                </h4>
                                <span>{duration}</span>
                              </div>
                              {/* <div className="experience-date">3.90/4</div> */}
                            </div>
                            <p>{description}</p>
                          </div>
                        )
                      }
                    )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ExperienceStyle>
  )
}

export default Experience
