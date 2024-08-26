import React from "react"
import WorkAndEducationStyle from "./work-and-education.style"

function WorkAndEducation() {
  return (
    <WorkAndEducationStyle>
      <div className="site-section">
        <div className="wrapper">
          <h3 className="site-title site-title-big mb-50">My Work Experience</h3>
          <div className="work-and-education-wrapper">
            <div className="column-row">
              <div className="column-6">
                <div className="education">
                  <h4 className="site-title site-title-medium mb-30">Education</h4>
                  <div className="education-item">
                    <div className="year-box">
                        <span>2008</span>
                    </div>
                    <div className="name-wrapper">
                      <span className="institute-name">Auckland Int'l School</span>
                      <span className="education">Education Science</span>
                    </div>
                  </div>
                  <div className="education-item">
                    <div className="year-box">
                        <span>2008</span>
                    </div>
                    <div className="name-wrapper">
                      <span className="institute-name">Auckland</span>
                      <span className="education">Education Science</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="column-6">
                <div className="education">
                  <h4 className="site-title site-title-medium mb-30">Entertainment</h4>
                  <div className="education-item">
                    <div className="year-box">
                        <span>2008</span>
                    </div>
                    <div className="name-wrapper">
                      <span className="institute-name">UI/UX Developer</span>
                      <span className="education">Apple Inc.</span>
                    </div>
                  </div>
                  <div className="education-item">
                    <div className="year-box">
                        <span>2009</span>
                    </div>
                    <div className="name-wrapper">
                      <span className="institute-name">Frontend Developer</span>
                      <span className="education">Google</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </WorkAndEducationStyle>
  )
}

export default WorkAndEducation
