import React from "react"
import CaseStudyStyle from "./case-study.style"
import BgPattern1 from "../../../common/assets/images/agency/case-study/bg-pattern-1.jpg";

function CaseStudy() {
    return (
        <CaseStudyStyle>
            <div className="site-section">
                <div className="wrapper">
                    <article>
                        <div className="column-row">
                            <div className="column column-7 column-sm-12">
                                <div className="case-study-showcase">
                                    <img src={BgPattern1}/>
                                </div>
                            </div>
                            <div className="column column-5 column-sm-12">
                                <div className="case-study-content">
                                    <div className="meta-tag button button-outline button-small button-rounded-big">
                                        <a href="#">Digital Art</a> ,<a href="#"> Drawings</a>
                                    </div>
                                    <header className="section-header">

                                        <h3 className="site-title site-title-medium case-study-title">
                                            <a href="#">The Blade's Illusion</a>
                                        </h3>
                                        <div className="section-subtitle">
                                            Service Brading, Marketindg Client Umbrella Corp. Industry
                                            Pharmaceutics Intro Roof party 90’s glossier farm-to-table [...]
                                        </div>
                                    </header>
                                    <a className="button button-rounded-medium button-big view-case-study" href="#">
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
