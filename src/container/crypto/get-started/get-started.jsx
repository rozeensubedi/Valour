import React from "react"
import GetStartedStyling from "./get-started.style"
import { Link } from "gatsby"
import { FiUserPlus } from "react-icons/fi"
import ContainerOne from "../../../common/assets/images/crypto/get-started/started-image-one.webp"

function GetStarted() {
  return (
    <GetStartedStyling>
      <div className="site-section site-started-section">
        <div className="wrapper">
          <header className="site-header text-center mb-40">
            <span className="sub-title">Get Started</span>
            <h2 className="site-title site-title-big ">Step by Step Process</h2>
            <p>
              Can’t wait to try ICO Crypto? You don’t have to! Getting started
              is a matter of minutes.
            </p>
          </header>
          <div className="started-section-content">
            <div className="column-row">
              <div className="column column-3 column-md-4 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
                <div className="started-detail-one">
                  <div className="started-icon mb-20">
                    <FiUserPlus size={50} color="var(--site-primary-color)" />
                  </div>
                  <h3 className="site-title site-title-medium mb-20">
                    Create Account
                  </h3>
                  <p className="mb-20">
                    Create your account today to unlock a world of possibilities
                    in the cryptocurrency and decentralized finance space.
                  </p>
                  <div className="link-wrapper">
                    <Link to="/" className="site-button">
                      Signup
                    </Link>
                  </div>
                </div>
              </div>
              <div className="column column-3 column-md-4 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
                <div className="started-content-info">
                  <img src={ContainerOne} />
                  <div className="started-content-detail">
                    <h3 className="site-title site-title-xs-small mb-10">
                      Verify Your Identity
                    </h3>
                    <p>
                      Complete the identity verification process to ensure
                      compliance and unlock full access to our platform's
                      features.
                    </p>
                  </div>
                </div>
              </div>
              <div className="column column-3 column-md-4 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
                <div className="started-content-info">
                  <img src={ContainerOne} />
                  <div className="started-content-detail">
                    <h3 className="site-title site-title-xs-small mb-10">
                      Verify Your Identity
                    </h3>
                    <p>
                      Complete the identity verification process to ensure
                      compliance and unlock full access to our platform's
                      features.
                    </p>
                  </div>
                </div>
              </div>
              <div className="column column-3 column-md-4 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
                <div className="started-content-info">
                  <img src={ContainerOne} />
                  <div className="started-content-detail">
                    <h3 className="site-title site-title-xs-small mb-10">
                      Verify Your Identity
                    </h3>
                    <p>
                      Complete the identity verification process to ensure
                      compliance and unlock full access to our platform's
                      features.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GetStartedStyling>
  )
}

export default GetStarted
