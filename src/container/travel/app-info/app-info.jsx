import React from "react"
import AppInfoStyle from "./app-info.style"
import AppSS from "../../../common/assets/images/travel/app-info/app-ss.webp"
import PlaceholderImg from "../../../common/assets/images/travel/app-info/placeholder-1.webp"
import { FaCheck } from "react-icons/fa6"
import { IoLogoApple } from "react-icons/io5";

function AppInfo() {
  return (
    <AppInfoStyle>
      <div className="wrapper app-info-wrapper mb-30">
        <div className="column-row">
          <div className="column column-6 column-md-12 column-sm-12">
            <div className="image-section-wrapper">
              <div className="image-section">
                <img className="image-ss" src={AppSS} />
                <img className="placeholder-image" src={PlaceholderImg} />
              </div>
            </div>
          </div>
          <div className="column column-6 column-md-12 column-sm-12">
            <div className="info-section">
              <h3 className="site-title site-title-large">
                Get 5% off on your First app booking Travel with us
              </h3>
              <p>
                We don’t just work with concrete and steel. We work with people.
                We are Approachable, with even our highest work work with
                concrete and steel. We work with people
              </p>
              <div className="column-row">
                <div className="column column-6 column-sm-12">
                  <ul>
                    <li>
                      <span className="icon-wrapper">
                        <FaCheck size={20} color="#fff" />
                      </span>
                      <span>Generation Technology</span>
                    </li>
                    <li>
                      <span className="icon-wrapper">
                        <FaCheck size={20} color="#fff" />
                      </span>
                      <span>Generation Technology</span>
                    </li>
                  </ul>
                </div>
                <div className="column column-6 column-sm-12">
                  <ul>
                    <li>
                      <span className="icon-wrapper">
                        <FaCheck size={20} color="#fff" />
                      </span>
                      <span>Generation Technology</span>
                    </li>
                    <li>
                      <span className="icon-wrapper">
                        <FaCheck size={20} color="#fff" />
                      </span>
                      <span>Generation Technology</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="links-wrapper">
                <a className="button" href="https://">
                  <div className="column-row">
                    <div className="column column-4">
                      <svg
                        className="store-icon"
                        class="kOqhQd"
                        aria-hidden="true"
                        viewBox="0 0 40 40"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path fill="none" d="M0,0h40v40H0V0z"></path>
                        <g>
                          <path
                            d="M19.7,19.2L4.3,35.3c0,0,0,0,0,0c0.5,1.7,2.1,3,4,3c0.8,0,1.5-0.2,2.1-0.6l0,0l17.4-9.9L19.7,19.2z"
                            fill="#EA4335"
                          ></path>
                          <path
                            d="M35.3,16.4L35.3,16.4l-7.5-4.3l-8.4,7.4l8.5,8.3l7.5-4.2c1.3-0.7,2.2-2.1,2.2-3.6C37.5,18.5,36.6,17.1,35.3,16.4z"
                            fill="#FBBC04"
                          ></path>
                          <path
                            d="M4.3,4.7C4.2,5,4.2,5.4,4.2,5.8v28.5c0,0.4,0,0.7,0.1,1.1l16-15.7L4.3,4.7z"
                            fill="#4285F4"
                          ></path>
                          <path
                            d="M19.8,20l8-7.9L10.5,2.3C9.9,1.9,9.1,1.7,8.3,1.7c-1.9,0-3.6,1.3-4,3c0,0,0,0,0,0L19.8,20z"
                            fill="#34A853"
                          ></path>
                        </g>
                      </svg>
                    </div>
                    <div className="column column-8 text-wrapper">
                      <span>Get it on</span>
                      <span>GOOGLE PLAY</span>
                    </div>
                  </div>
                </a>
                <a className="button" href="https://play.google.com/store/">
                  <div className="column-row">
                    <div className="column column-4">
                    <IoLogoApple size={35}/>

                    </div>
                    <div className="column column-8 text-wrapper">
                      <span>Get it on</span>
                      <span>Apple Store</span>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppInfoStyle>
  )
}

export default AppInfo
