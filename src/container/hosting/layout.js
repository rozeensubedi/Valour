import React from "react"

import Footer from "./footer/footer"
import { data } from "../../common/data/hosting"
import HostingStyle from "./hosting.style"
import PageBanner from "./page-banner/page-banner"
import '../../common/assets/css/index.css';
import { Seo } from "../../common/components/seo"

function Layout({ children,bannerSemiTitle,buttonText, bannerTitle, bannerContent, bannerImage}) {
  return (
    <>
      <HostingStyle />
      <Seo/>
      <div className="page-layout">
        <PageBanner
          title={bannerTitle}
          semiTitle={bannerSemiTitle}
          content={bannerContent}
          buttonText={buttonText}
          image={bannerImage}
        />
        {children}
        <Footer

        />
      </div>
    </>
  )
}

export default Layout
