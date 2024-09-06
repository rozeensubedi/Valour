import React from "react"
import AboutImgOne from "../../../common/assets/images/healthcare/about/about-one.webp"
import AboutImgTwo from "../../../common/assets/images/healthcare/about/about-two.webp"
import AboutImgThree from "../../../common/assets/images/healthcare/about/about-three.webp"
import AboutStyle from "./about.style"
import { graphql, Link, useStaticQuery } from "gatsby"
import { socialIcons } from "../../../common/data/social-icons"

function About() {
  const data = useStaticQuery(graphql`
    query healthcareAboutSection {
      allHealthcareJson {
        edges {
          node {
            healthcareAboutSectionFeatures {
              item
              icon
            }
          }
        }
      }
    }
  `)

  const { healthcareAboutSectionFeatures } =
    data.allHealthcareJson.edges[0].node

  return (
    <AboutStyle>
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div
              className="column column-6 column-sm-12 mb-sm-30"
              data-aos="fade-right"
            >
              <div className="about-left-content">
                <div className="about-image-one">
                  <img src={AboutImgOne} alt="About" />
                  <img src={AboutImgTwo} alt="About" />
                </div>
                <div className="about-image-two">
                  <img src={AboutImgThree} alt="About" />
                </div>
              </div>
            </div>
            <div className="column column-6 column-sm-12" data-aos="fade-left">
              <div className="about-right-content">
                <header className="section-header">
                  <span className="sub-title">About us</span>
                  <h2 className="site-title site-title-big">
                    Welcome to Valour Hospital & Healthcare
                  </h2>
                  <div className="section-subtitle">
                    At Valour, we are committed to providing exceptional care
                    and support for your health and well-being. Our dedicated
                    team offers comprehensive medical services tailored to meet
                    your needs. Experience compassionate care and advanced
                    treatment options in a state-of-the-art facility designed
                    with your comfort in mind.
                  </div>
                </header>
                <div className="about-section-feature">
                  <ul>
                    {healthcareAboutSectionFeatures &&
                      healthcareAboutSectionFeatures.map(
                        ({ icon, item }, index) => {
                          return (
                            <li key={`healthcareAboutSectionFeatures${index}`}>
                              {socialIcons[icon]}
                              {item}
                            </li>
                          )
                        }
                      )}
                  </ul>
                </div>

                <Link className="button button-rounded-small" to="/about">
                  Read More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AboutStyle>
  )
}

export default About
