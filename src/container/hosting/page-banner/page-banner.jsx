import React from "react"
import Header from "../header/header"
import { data } from "../../../common/data/hosting/index"
import PageBannerStyle from "./pageBanner.style"
import PageImage from "../../../common/assets/images/hosting/page-banner/pagebanner-one.png"

function PageBanner() {
  return (
    <PageBannerStyle>
      <div className="page-banner-layout">
        <div className="site-section page-banner-content">
          <Header navItems={data.navItems} />
          <div className="site-page-banner">
            <div className="wrapper">
              <div className="column-row">
                <div className="column column-6 column-sm-12">
                  <span className="banner-sub-title">FAQ's</span>
                  <h2 className="site-title site-title-big mb-20">
                    Frequently asked questions
                  </h2>
                  <p className="mb-20">
                    You can also do this by logging into a server directly, but
                    the process requires some technical knowledge since a single
                    mistake can break your entire site 
                  </p>
                  <button>Ask A Question</button>
                </div>
                <div className="column column-6 column-sm-12">
                  <div className="page-banner-image">
                    <img src={PageImage} alt="Page Banner Image"></img>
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
