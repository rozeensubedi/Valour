import React from "react"
import AppInfoStyle from "./app-info.style"
import PlaceholderSquare from "../../../common/assets/images/placeholder-square.webp"
import PlaceholderPortrait from "../../../common/assets/images/placeholder-portrait.webp"
import { IoLogoApple } from "react-icons/io5"
import AppInfoItem from "./app-info-item/app-info-item"
import { FaCheck } from "react-icons/fa6"
import StoreButton from "./store-button/store-button"

function AppInfo() {
  return (
    <AppInfoStyle>
      <div className="site-section section-spacing-medium site-app-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-30">
              <div className="app-image-area mb-50">
                <div className="app-image app-image-one">
                  <img
                    src={PlaceholderPortrait}
                    alt="App feature 1"
                    height={"100%"}
                    width={"100%"}
                    loading="lazy"
                  />
                </div>
                <div className="app-image app-image-two">
                  <img
                    src={PlaceholderSquare}
                    alt="App feature 2"
                    height={"100%"}
                    width={"100%"}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <header className="section-header">
                <h2 className="site-title site-title-large mb-20">
                  Get 5% Off Your First Booking with Us!
                </h2>
                <div className="section-subtitle">
                  We don’t just build travel experiences, we craft memorable
                  journeys. Our commitment is to provide personalized,
                  approachable service for all your travel needs.
                </div>
              </header>
              <div className="app-features-list  mb-20">
                <ul>
                  <AppInfoItem
                    title="Fast Generation"
                    icon={
                      <FaCheck
                        size={23}
                        color="var(--site-secondary-bg-color)"
                      />
                    }
                  />
                  <AppInfoItem
                    title="Superior Audio "
                    icon={
                      <FaCheck
                        size={23}
                        color="var(--site-secondary-bg-color)"
                      />
                    }
                  />
                  <AppInfoItem
                    title="Intuitive Interface"
                    icon={
                      <FaCheck
                        size={23}
                        color="var(--site-secondary-bg-color)"
                      />
                    }
                  />
                  <AppInfoItem
                    title="Customizable Features"
                    icon={
                      <FaCheck
                        size={23}
                        color="var(--site-secondary-bg-color)"
                      />
                    }
                  />
                </ul>
              </div>
              <div className="app-button-list">
                <StoreButton
                  link=""
                  icon={
                    <svg
                      className="kOqhQd"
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
                  }
                  storeName="Google Play"
                />
                <StoreButton
                  link=""
                  icon={<IoLogoApple size={35} />}
                  storeName="Apple  Store"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppInfoStyle>
  )
}

export default AppInfo
