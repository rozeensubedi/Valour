import React from "react"
import Header from "../header/header"
import PageBannerStyle from "./pageBanner.style"

function PageBanner({semiTitle, title, content, buttonText, image, imageAlt, navItems}) {
  return (
    <PageBannerStyle>
      <div className="page-banner-layout">
        <div className="site-section page-banner-content">
          <Header navItems={navItems} />
          <div className="site-page-banner">
            <div className="wrapper">
              <div className="column-row">
                <div className="column column-6 column-sm-12">
                  <span className="banner-sub-title">{semiTitle}</span>
                  <h2 className="site-title site-title-big mb-20">
                    {title}
                  </h2>
                  <p className="mb-20">
                  {content}
                  </p>
                  <button>{buttonText}</button>
                </div>
                <div className="column column-6 column-sm-12">
                  <div className="page-banner-image">
                    <img src={image} alt={imageAlt}></img>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageBannerStyle>
  )
}

export default PageBanner
