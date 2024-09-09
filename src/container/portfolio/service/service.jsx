import React from "react"
import ServiceStyle from "./service.style"
import { CiMobile3 } from "react-icons/ci"
import { MdArrowOutward } from "react-icons/md"
import { graphql, useStaticQuery } from "gatsby"
import { socialIcons } from "../../../common/data/social-icons"

function Service() {
  const data = useStaticQuery(graphql`
    query portfolioService {
      allPortfolioJson {
        edges {
          node {
            portfolioSpecialties {
              icon
              title
            }
          }
        }
      }
    }
  `)

  const { portfolioSpecialties } = data.allPortfolioJson.edges[0].node

  return (
    <ServiceStyle id="#services">
      <div className="site-section site-service-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12">
              <header className="section-header">
                <span className="sub-title">Services</span>
                <h2 className="site-title site-title-big">My specialties</h2>
              </header>
            </div>
            <div className="column column-6 column-sm-12 mb-sm-50">
              <div className="section-subtitle">
                Synergistically seize front-end methods of empowerment without
                extensive core competencies. Progressively repurpose alternative
                platforms
              </div>
            </div>
          </div>
          <div className="column-row">
            <div className="column column-8 column-sm-12 mb-sm-30">
              <div className="service-section-content">
                {portfolioSpecialties &&
                  portfolioSpecialties.map(({ icon, title }, index) => {
                    const Icon = socialIcons[icon]
                    return (
                      <div className="service-content-items">
                        <span className="service-icons">
                          {Icon && <Icon size={35} />}
                        </span>
                        <h3 className="site-title site-title-small">
                          {title}
                          <span>
                            <MdArrowOutward />
                          </span>
                        </h3>
                      </div>
                    )
                  })}
              </div>
            </div>
            <div className="column column-4 column-sm-12">
              <div className="service-detail-info">
                <span className="service-detail-icon">
                  <MdArrowOutward size={70} color="var(--site-primary-color)" />
                </span>
                <div className="service-info">
                  <span>Say hello!</span>
                  <h3 className="site-title site-title-medium">
                  no-reply@wpmotif.com
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ServiceStyle>
  )
}

export default Service
