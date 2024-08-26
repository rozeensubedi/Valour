import React from "react"
import GetStartedStyling from "./get-started.style"
import { FiUserPlus } from "react-icons/fi"
import GSContainerOne from "./gs-container-one/gs-container-one"
import StartedContentInfo from "./started-content-info/started-content-info"
import ShapeLeft from "../shape-left/shape-left"

function GetStarted({ getStartedSteps }) {
  return (
    <GetStartedStyling>
      <div className="site-section site-started-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Get Started</span>
            <h2 className="site-title site-title-big ">Step by Step Process</h2>
            <div className="section-subtitle">
              Can’t wait to try ICO Crypto? You don’t have to! Getting started
              is a matter of minutes.
            </div>
          </header>
          <div className="started-section-content">
            <div className="column-row">
              <div className="column column-3 column-md-4 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
                <GSContainerOne
                  icon={
                    <FiUserPlus size={50} color="var(--site-primary-color)" />
                  }
                  title="Create Account"
                  content="Create your account today to unlock a world of possibilities in the
                          cryptocurrency and decentralized finance space."
                  btnContent="Signup"
                  link="/"
                />
              </div>
              {getStartedSteps &&
                getStartedSteps.map(({ image, title, content }) => {
                  return (
                    <div className="column column-3 column-md-4 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
                      <StartedContentInfo
                        image={image}
                        title={title}
                        content={content}
                      />
                    </div>
                  )
                })}
            </div>
          </div>
        </div>
        <ShapeLeft />
      </div>
    </GetStartedStyling>
  )
}

export default GetStarted
