import React from "react"
import GetStartedStyling from "./get-started.style"
import { Link } from "gatsby"
import { FiUserPlus } from "react-icons/fi"
import ContainerOne from "../../../common/assets/images/crypto/get-started/container-1.jpg"

function GetStarted() {
  return (
    <GetStartedStyling>
      <div className="site-section">
        <div className="wrapper">
          <h3 className="site-title site-title-big mb-40">
            How to Get Started
          </h3>
          <div className="starting-steps">
            <div className="column-row">
              <div className="column column-3 column-md-6 column-sm-12">
                <div className="starting-container-1 mb-20">
                  <div className="icon-wrapper mb-20">
                    <FiUserPlus size={50} color="var(--site-primary-color)" />
                  </div>
                  <h4 className="site-title site-title-medium mb-20">
                    Create Account
                  </h4>
                  <p className="mb-20">
                    Create your account today to unlock a world of possibilities
                    in the cryptocurrency and decentralized finance space.
                  </p>
                  <div className="link-wrapper">
                    <Link to="/" className="button">
                      Signup
                    </Link>
                  </div>
                </div>
              </div>
              <div className="column column-3 column-md-6 column-sm-12">
                <div className="starting-container-2 mb-50">
                  <img src={ContainerOne} />
                  <div className="container-content">
                    <h4 className="site-title site-title-medium mb-20">
                      Verify Your Identity
                    </h4>
                    <p>
                      Complete the identity verification process to ensure
                      compliance and unlock full access to our platform's
                      features.
                    </p>
                  </div>
                </div>
              </div>
              <div className="column column-3 column-md-6 column-sm-12">
                <div className="starting-container-2 mb-50">
                  <img src={ContainerOne} />
                  <div className="container-content">
                    <h4 className="site-title site-title-medium mb-20">
                      Verify Your Identity
                    </h4>
                    <p>
                      Complete the identity verification process to ensure
                      compliance and unlock full access to our platform's
                      features.
                    </p>
                  </div>
                </div>
              </div>
              <div className="column column-3 column-md-6 column-sm-12">
                <div className="starting-container-2 mb-50">
                  <img src={ContainerOne} />
                  <div className="container-content">
                    <h4 className="site-title site-title-medium mb-20">
                      Verify Your Identity
                    </h4>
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
