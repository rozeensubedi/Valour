import React from "react"
import PageBannerStyle from "./page-banner.style"
import { MdKeyboardDoubleArrowRight } from "react-icons/md"

function PageBanner() {
  return (
    <PageBannerStyle>
      <div className="site-section site-page-banner">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-12">
              <div className="page-banner-content">
                <h2 className="site-title site-title-big">About</h2>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit
                  essecillum dolore fugiat nulla pariatur
                </p>
                <ul className="breadcumb-menu">
                  <li>
                    <a href="">Home</a>
                    <MdKeyboardDoubleArrowRight />
                  </li>
                  <li>About</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageBannerStyle>
  )
}

export default PageBanner
