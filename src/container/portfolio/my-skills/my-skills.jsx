import React from "react"
import MySkillsStyle from "./my-skills.style"
import FigmaImage from "../../../common/assets/images/portfolio/skills/figma.svg"

function MySkills() {
  return (
    <MySkillsStyle>
      <h3 className="site-title site-title-big">My Skills</h3>
      <div className="site-section">
        <div className="wrapper">
          <div className="skills-wrapper">
            <div className="column-row">
              <div className="column column-2 column-sm-6 mb-20">
                <div className="skill-item">
                  <div className="skill-box">
                    <img src={FigmaImage} />
                    <span>92%</span>
                  </div>{" "}
                  <div className="name"></div>
                </div>
              </div>
              <div className="column column-2 column-sm-6  mb-20">
                <div className="skill-item">
                  <div className="skill-box">
                    <img src={FigmaImage} />
                    <span>92%</span>
                  </div>
                  <div className="name"></div>
                </div>
              </div>
              <div className="column column-2 column-sm-6 mb-20">
                <div className="skill-item">
                  <div className="skill-box">
                    <img src={FigmaImage} />
                    <span>92%</span>
                  </div>{" "}
                  <div className="name"></div>
                </div>
              </div>
              <div className="column column-2 column-sm-6 mb-20">
                <div className="skill-item">
                  <div className="skill-box">
                    <img src={FigmaImage} />
                    <span>92%</span>
                  </div>{" "}
                  <div className="name"></div>
                </div>
              </div>
              <div className="column column-2 column-sm-6 mb-20">
                <div className="skill-item">
                  <div className="skill-box">
                    <img src={FigmaImage} />
                    <span>92%</span>
                  </div>{" "}
                  <div className="name"></div>
                </div>
              </div>
              <div className="column column-2 column-sm-6 mb-20">
                <div className="skill-item">
                  <div className="skill-box">
                    <img src={FigmaImage} />
                    <span>92%</span>
                  </div>{" "}
                  <div className="name"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MySkillsStyle>
  )
}

export default MySkills
