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
                <div className="column column-6 column-sm-6 column-xs-12">
                  <span className="banner-sub-title">{semiTitle}</span>
                  <h1 className="site-title site-title-big mb-20">{title}</h1>
                  <p className="mb-20">{content}</p>
                  <button>{buttonText}</button>
                </div>
                <div className="column column-6 column-sm-6">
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
