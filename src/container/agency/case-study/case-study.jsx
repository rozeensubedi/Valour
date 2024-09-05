import React from "react"
import CaseStudyStyle from "./case-study.style"
import BgPattern1 from "../../../common/assets/images/agency/case-study/cause-study-img.webp"
import { Link } from "gatsby"

function CaseStudy() {
  return (
    <CaseStudyStyle>
      <div className="site-section site-case-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-7 column-sm-12 mb-sm-30">
              <div className="case-study-image">
                <img src={BgPattern1} alt="Background Image" />
              </div>
            </div>
            <div className="column column-5 column-sm-12">
              <div className="case-study-content">
                <div className="meta-tag">
                  <a href="#">Digital Art</a> ,<a href="#"> Drawings</a>
                </div>
                <header className="section-header">
                  <h2 className="site-title site-title-big">
                    <a href="#">The Blade's Illusion</a>
                  </h2>
                  <div className="section-subtitle">
                    Service Brading, Marketing Client Umbrella Corp. Industry
                    Pharmaceutics Intro Roof party 90’s glossier farm-to-table
                    [...]
                  </div>
                </header>
                <Link
                  to="/"
                  className="button button-big button-outline button-rounded-small"
                >
                  View Case Study
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CaseStudyStyle>
  )
}

export default CaseStudy
