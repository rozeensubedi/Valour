import React from "react"
import PageBannerStyle from "./page-banner.style"
import { MdKeyboardDoubleArrowRight } from "react-icons/md"
import { Link } from "gatsby"

function PageBanner({title, bannerContent}) {
  return (
    <PageBannerStyle>
      <div className="site-section site-page-banner">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-12">
              <div className="page-banner-content">
                <h2 className="site-title site-title-big">{title}</h2>
                <p>
                 {bannerContent}
                </p>
                <ul className="breadcumb-menu">
                  <li>
                    <Link to="/">Home</Link>
                    <MdKeyboardDoubleArrowRight />
                  </li>
                  <li>{title}</li>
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
