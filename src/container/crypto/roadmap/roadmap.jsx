import React from "react"
import RoadmapStyle from "./roadmap.style"
import ShapeLeft from "../shape-left/shape-left"

function Roadmap() {
  return (
    <RoadmapStyle id="roadmap">
      <div className="site-section site-roadmap-section">
        <div className="wrapper-fluid">
          <header className="section-header section-header-center">
            <span className="sub-title">Our Roadmap</span>
            <h2 className="site-title site-title-big">
            Bigtech: Strategic Vision & Project Milestones
            </h2>
          </header>
          <div className="roadmap-content-details">
            <div className="roadmap-top-content">
              <div className="roadmap-top-items">
                <h3 className="site-title site-title-small">Project idea</h3>
                <p>Launched as a Kickstarter project a few years ago.</p>
                <div className="roadmap-year-detail">
                  <div className="roadmap-circle">
                    <span></span>
                  </div>
                  <span>Mid of Q4 2024</span>
                </div>
              </div>
              <div className="roadmap-top-items">
                <h3 className="site-title site-title-small">Token Sales</h3>
                <p>Anticipating significant growth in the crypto payments industry.</p>
                <div className="roadmap-year-detail">
                  <div className="roadmap-circle">
                    <span></span>
                  </div>
                  <span>Mid of Q4 2024</span>
                </div>
              </div>
            </div>
            <div className="roadmap-line-content"></div>
            <div className="roadmap-bottom-content">
              <div className="roadmap-top-items">
                <div className="roadmap-year-detail">
                  <span>Mid of Q4 2024</span>
                  <div className="roadmap-circle">
                    <span></span>
                  </div>
                </div>
                <h3 className="site-title site-title-small">
                ICO Platform Launch                </h3>
                <p>Developing and launching our ICO platform.</p>
                </div>
              <div className="roadmap-top-items">
                <div className="roadmap-year-detail">
                  <span>Mid of Q4 2024</span>
                  <div className="roadmap-circle">
                    <span></span>
                  </div>
                </div>
                <h3 className="site-title site-title-small">
                Business Development                </h3>
                <p>Preparing for ICO and launching our mobile application.</p>
                </div>
              <div className="roadmap-top-items">
                <div className="roadmap-year-detail">
                  <span>Mid of Q4 2024</span>
                  <div className="roadmap-circle">
                    <span></span>
                  </div>
                </div>
                <h3 className="site-title site-title-small">
                Commercial Preparation                </h3>
                <p>Final team meetings and commercial action plans.</p>
              </div>
            </div>
          </div>//
        </div>
        <ShapeLeft />
      </div>
    </RoadmapStyle>
  )
}

export default Roadmap
