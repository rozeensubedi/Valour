import React from "react"
import RecentWorkStyle from "./recent-work.style"
import { MdArrowOutward } from "react-icons/md"
import WorkImageOne from "../../../common/assets/images/portfolio/recent-works/work-1.jpg"

function RecentWork() {
  return (
    <RecentWorkStyle>
      <div className="site-section">
        <div className="wrapper">
          <h3>My Recent Works</h3>
          <div className="tab-container">
            <button>All</button>
            <button>Apps</button>
            <button>Branding</button>
            <button>UX/UI</button>
          </div>
          <div className="recent-works-wrapper">
            <div className="column-row">
              <div className="column column-6">
                <div className="recent-work-item">
                  <img src={WorkImageOne} />
                  <div className="recent-work-item-content">
                    <div className="column-row">
                      <div className="column column-8">
                        <h4 className="site-title site-title-medium">
                          Sebastian
                        </h4>
                        <p className="recent-work-item-paragraph">
                          Project was about precision and information.
                        </p>
                      </div>
                      <div className="column column-4">
                        <MdArrowOutward size={30} />
                      </div>
                    </div>
                  </div>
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
