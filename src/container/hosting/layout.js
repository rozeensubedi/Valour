import React from "react"

import Footer from "./footer/footer"
import { data } from "../../common/data/hosting"
import HostingStyle from "./hosting.style"
import PageBanner from "./page-banner/page-banner"
import '../../common/assets/css/index.css';

function Layout({ children, navItems, bannerSemiTitle, bannerTitle, bannerContent, bannerButtonText, bannerImage, bannerImageAlt }) {
  return (
    <>
      <HostingStyle />
      <PageBanner 
      navItems={navItems}
      semiTitle={bannerSemiTitle}
      title={bannerTitle}
      content={bannerContent}
      buttonText={bannerButtonText}
      image={bannerImage}
      imageAlt={bannerImageAlt}

      />
      {children}
      <Footer
        navItems={data.navItems}
        footerAcceptedPayments={data.footerAcceptedPayments}
      />
    </>
  )
}

export default Layout
