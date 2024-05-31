import React from "react"
import { HeaderWrapper } from "./header.style"

function Header(props) {
  return (
    <div id="header-wrapper">
      <HeaderWrapper>
        <div className="header-content">
          <div className="top-header-area">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="political-header-left-content">
                    <ul>
                      <li>
                        <a href="#">
                          <i className="flaticon-phone-call-i"></i>
                          Call for help: (+09)555 234-8765
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="flaticon-phone-call-i"></i>
                          Call for help: (+09)555 234-8765
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <nav
            id="navbar"
            className="navbar navbar-expand-md navbar-light nav-style7"
          >
            <div className="container-fluid">
              <a href="/political-campaign">
                <img className="main-logo" />
                <img className="white-logo" />
              </a>
              <button
                className="navbar-toggler navbar-toggler-right collapsed"
                type="button"
              >
                <span className="icon-bar top-bar"></span>
                <span className="icon-bar middle-bar"></span>
                <span className="icon-bar bottom-bar"></span>
              </button>
              <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav ms-auto">
                  <li className="nav-item">
                    <a className="nav-link" href="#">
                      Home
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#">
                      Home
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#">
                      Home
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#">
                      Home
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#">
                      Home
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#">
                      Home
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#">
                      Home
                    </a>
                  </li>
                </ul>
              </div>
              <div className="others-options d-flex align-items-center style7">
                <div className="option-item">
                  <a href="#">Contact Us</a>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </HeaderWrapper>
    </div>
  )
}

export default Header
