import React from "react"
import RecentWorkStyle from "./recent-work.style"
import { MdArrowOutward } from "react-icons/md"
import WorkImgOne from "../../../common/assets/images/portfolio/recent-works/works-image-one.webp"
import { Link } from "gatsby"

function RecentWork() {
  return (
    <RecentWorkStyle>
      <div className="site-section site-recent-work">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Portfolio</span>
            <h2 className="site-title site-title-big">My recent work</h2>
          </header>
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-30 bg-overlay">
              <div className="recent-work-image">
                <img src={WorkImgOne} alt="Recent works image" />
                <div className="recent-work-detail">
                  <div className="recent-work-title">
                    <h3 className="site-title site-title-medium">New Age</h3>
                    <p>Project was about precision and information.</p>
                  </div>
                  <Link to="/" className="recent-work-icon">
                    <MdArrowOutward
                      size={45}
                      color="var(--site-alt-text-color)"
                    />
                  </Link>
                </div>
              </div>
            </div>
            <div className="column column-6 column-sm-12 mb-30">
              <div className="recent-work-image">
                <img src={WorkImgOne} alt="Recent works image" />
                <div className="recent-work-detail">
                  <div className="recent-work-title">
                    <h3 className="site-title site-title-medium">New Age</h3>
                    <p>Project was about precision and information.</p>
                  </div>
                  <Link to="/" className="recent-work-icon">
                    <MdArrowOutward
                      size={45}
                      color="var(--site-alt-text-color)"
                    />
                  </Link>
                </div>
              </div>
            </div>
            <div className="column column-6 column-sm-12 mb-30">
              <div className="recent-work-image">
                <img src={WorkImgOne} alt="Recent works image" />
                <div className="recent-work-detail">
                  <div className="recent-work-title">
                    <h3 className="site-title site-title-medium">New Age</h3>
                    <p>Project was about precision and information.</p>
                  </div>
                  <Link to="/" className="recent-work-icon">
                    <MdArrowOutward
                      size={45}
                      color="var(--site-alt-text-color)"
                    />
                  </Link>
                </div>
              </div>
            </div>
            <div className="column column-6 column-sm-12 mb-30 bg-overlay">
              <div className="recent-work-image">
                <img src={WorkImgOne} alt="Recent works image" />
                <div className="recent-work-detail">
                  <div className="recent-work-title">
                    <h3 className="site-title site-title-medium">New Age</h3>
                    <p>Project was about precision and information.</p>
                  </div>
                  <Link to="/" className="recent-work-icon">
                    <MdArrowOutward
                      size={45}
                      color="var(--site-alt-text-color)"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </RecentWorkStyle>
  )
}

export default RecentWork
