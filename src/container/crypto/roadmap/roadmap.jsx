import React from "react"
import RoadmapStyle from "./roadmap.style"
import ShapeLeft from "../shape-left/shape-left"

function Roadmap() {
  return (
    <RoadmapStyle id="roadmap">
      <div className="site-section site-roadmap-section">
        <div className="wrapper-fluid">
          <header className="section-header section-header-center">
            <span className="sub-title">Roadmap</span>
            <h2 className="site-title site-title-big">
              Bigtech Strategy and Project Plan
            </h2>
          </header>
          <div className="roadmap-content-details">
            <div className="roadmap-top-content">
              <div className="roadmap-top-items">
                <h3 className="site-title site-title-small">Project idea</h3>
                <p>Kickstarter project, it was launched a few years ago.</p>
                <div className="roadmap-year-detail">
                  <div className="roadmap-circle">
                    <span></span>
                  </div>
                  <span>Mid of Q4 2024</span>
                </div>
              </div>
              <div className="roadmap-top-items">
                <h3 className="site-title site-title-small">Token Sales</h3>
                <p>Online crypto payments industry growth to boom</p>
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
                  Start ICO platform
                </h3>
                <p>We created an plan to develope an ico platform</p>
              </div>
              <div className="roadmap-top-items">
                <div className="roadmap-year-detail">
                  <span>Mid of Q4 2024</span>
                  <div className="roadmap-circle">
                    <span></span>
                  </div>
                </div>
                <h3 className="site-title site-title-small">
                  Business Conception
                </h3>
                <p>ICO preparation and launched mobile application</p>
              </div>
              <div className="roadmap-top-items">
                <div className="roadmap-year-detail">
                  <span>Mid of Q4 2024</span>
                  <div className="roadmap-circle">
                    <span></span>
                  </div>
                </div>
                <h3 className="site-title site-title-small">
                  Start ICO platform
                </h3>
                <p>Team meeting and commercial preparation and take action</p>
              </div>
            </div>
          </div>
        </div>
        <ShapeLeft />
      </div>
    </RoadmapStyle>
  )
}

export default Roadmap
