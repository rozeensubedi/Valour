import React from "react"
import CaseStudyStyle from "./case-study.style"

function CaseStudy() {
  return (
    <CaseStudyStyle>
      <div className="site-section">
        <div className="wrapper">
          <article>
          <div className="column-row">
            <div className="column column-7 column-sm-12">
              <div className="case-study-showcase"></div>
            </div>
            <div className="column column-5 column-sm-12">
              <div className="case-study-content">
                <div className="meta-tag button-outline button-small button-rounded-big">
                  <a href="#">Digital Art</a> ,<a href="#"> Drawings</a>
                </div>
                <a className="title-wrapper" href="#">
                  <h3 className="site-title site-title-medium case-study-title">
                    The Blade's Illusion
                  </h3>
                </a>

                <p className="content">
                  Service Brading, Marketindg Client Umbrella Corp. Industry
                  Pharmaceutics Intro Roof party 90’s glossier farm-to-table [...]
                </p>
                <a
                  className="button button-outline button-rounded-medium button-big"
                  href="#"
                >
                  View Case Study
                </a>
              </div>
            </div>
          </div>
          </article>
        </div>
      </div>
    </CaseStudyStyle>
  )
}

export default CaseStudy
