import React, { useLayoutEffect, useState } from "react"
import ExperienceStyle from "./experience.style"
import { graphql, useStaticQuery } from "gatsby"
import ResumeItem from "./resume-item/resume-item"

function Experience() {
  const [selectedCategory, setSelectedCategory] = useState("Education")

  useLayoutEffect(() => {
    setTimeout(() => {
      if (selectedCategory === "Professional Skills") {
        let skillExperience = document.querySelectorAll(`.skill-percentage`)
        skillExperience.forEach((element, index) => {
          if (element.getAttribute("data-percentage")) {
            const percentage = element.getAttribute("data-percentage")
            element.style.setProperty("--percentage-width", percentage + "%")
          }
        })
      }
    }, 50)
  }, [selectedCategory])

  const data = useStaticQuery(graphql`
    query portfolioExperience {
      allPortfolioJson {
        edges {
          node {
            portFolioInstructorExperience {
              date
              description
              institution
            }
            portfolioEducation {
              degree
              description
              gpa
              university
            }
            portfolioExperience {
              company
              description
              duration
              jobTitle
            }
            portfolioInterviewExperience {
              company
              date
              description
            }
            designSkills {
              percentage
              text
            }
            developmentSkills {
              percentage
              text
            }
          }
        }
      }
    }
  `)

  const {
    portFolioInstructorExperience,
    portfolioEducation,
    portfolioExperience,
    portfolioInterviewExperience,
    designSkills,
    developmentSkills,
  } = data.allPortfolioJson.edges[0].node

  return (
    <ExperienceStyle id="resume">
      <div className="site-section site-experience-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">7+ Years of Experience</span>
            <h2 className="site-title site-title-big">My Resume</h2>
          </header>
          <div className="resume-category mb-50">
            <ul>
              <li
                className={`${
                  selectedCategory === "Education"
                    ? "selected-resume-category"
                    : ""
                }`}
              >
                <button
                  onClick={() => {
                    setSelectedCategory("Education")
                  }}
                  className="button-transparent button-medium"
                >
                  Education
                </button>
              </li>
              <li
                className={`${
                  selectedCategory === "Professional Skills"
                    ? "selected-resume-category"
                    : ""
                }`}
              >
                <button
                  onClick={() => {
                    setSelectedCategory("Professional Skills")
                  }}
                  className="button-transparent button-medium"
                >
                  Professional Skills
                </button>
              </li>
              <li
                className={`${
                  selectedCategory === "Experience"
                    ? "selected-resume-category"
                    : ""
                }`}
              >
                <button
                  onClick={() => {
                    setSelectedCategory("Experience")
                  }}
                  className="button-transparent button-medium"
                >
                  Experience
                </button>
              </li>
              <li
                className={`${
                  selectedCategory === "Interview"
                    ? "selected-resume-category"
                    : ""
                }`}
              >
                <button
                  onClick={() => {
                    setSelectedCategory("Interview")
                  }}
                  className="button-transparent button-medium"
                >
                  Interview
                </button>
              </li>
            </ul>
          </div>
          {selectedCategory === "Education" && (
            <div className="column-row">
              <div className="column column-6 column-sm-12 mb-sm-50">
                <ResumeItem subTitle="1998 - 2019" title="Education Quality">
                  {portfolioEducation &&
                    portfolioEducation.map(
                      ({ degree, description, gpa, university }, index) => {
                        return (
                          <div key={`${description}-${index}`} className="experience-list-detail">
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
                </ResumeItem>
              </div>
              <div className="column column-6 column-sm-12">
                <ResumeItem subTitle={"2010-PRESENT"} title="Experience">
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
                </ResumeItem>
              </div>
            </div>
          )}
          {selectedCategory === "Experience" && (
            <div className="column-row">
              <div className="column column-6 column-sm-12">
                <ResumeItem subTitle={"2010-PRESENT"} title="Job Experience">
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
                </ResumeItem>
              </div>
              <div className="column column-6 column-sm-12">
                <ResumeItem
                  subTitle={"2018-PRESENT"}
                  title="Instructor Experience"
                >
                  {portFolioInstructorExperience &&
                    portFolioInstructorExperience.map(
                      ({ institution, description, date }, index) => {
                        return (
                          <div
                            key={`${institution}-${index}`}
                            className="experience-list-detail"
                          >
                            <div className="experience-title-date">
                              <div className="experience-title">
                                <h4 className="site-title site-title-small">
                                  {institution}
                                </h4>
                                <span>{date}</span>
                              </div>
                              {/* <div className="experience-date">3.90/4</div> */}
                            </div>
                            <p>{description}</p>
                          </div>
                        )
                      }
                    )}
                </ResumeItem>
              </div>
            </div>
          )}
          {selectedCategory === "Interview" && (
            <div className="column-row">
              <div className="column column-6 column-sm-12">
                <ResumeItem subTitle={"2010-PRESENT"} title="Job Experience">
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
                </ResumeItem>
              </div>
              <div className="column column-6 column-sm-12">
                <ResumeItem
                  subTitle={"2024-PRESENT"}
                  title="Interview Experience"
                >
                  {portfolioInterviewExperience &&
                    portfolioInterviewExperience.map(
                      ({ company, date, description }, index) => {
                        return (
                          <div
                            key={`${company}-${index}`}
                            className="experience-list-detail"
                          >
                            <div className="experience-title-date">
                              <div className="experience-title">
                                <h4 className="site-title site-title-small">
                                  {company}
                                </h4>
                                <span>{date}</span>
                              </div>
                              {/* <div className="experience-date">3.90/4</div> */}
                            </div>
                            <p>{description}</p>
                          </div>
                        )
                      }
                    )}
                </ResumeItem>
              </div>
            </div>
          )}
          {selectedCategory === "Professional Skills" && (
            <div className="column-row">
              <div className="column column-6 column-sm-12">
                <h4 className="site-title site-title-medium mb-30">
                  Design Skills
                </h4>
                {designSkills &&
                  designSkills.map(({ percentage, text }, index) => {
                    return (
                      <div
                        key={`${text}-${index}`}
                        className="skill-item mb-10"
                      >
                        <span>{text}</span>
                        <div
                          className="skill-percentage"
                          data-percentage={parseInt(percentage)}
                        >
                          <span className="skill-percentage-value">
                            {percentage}
                          </span>
                        </div>
                      </div>
                    )
                  })}
              </div>
              <div className="column column-6 column-sm-12">
                <h4 className="site-title site-title-medium mb-30">
                  Development Skills
                </h4>
                {developmentSkills &&
                  developmentSkills.map(({ percentage, text }, index) => {
                    return (
                      <div
                        key={`${text}-${index}`}
                        className="skill-item mb-10"
                      >
                        <span>{text}</span>
                        <div
                          className="skill-percentage"
                          data-percentage={parseInt(percentage)}
                        >
                          <span className="skill-percentage-value">
                            {percentage}
                          </span>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>
          )}
        </div>
      </div>
    </ExperienceStyle>
  )
}

export default Experience
