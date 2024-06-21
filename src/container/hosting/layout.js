import React from "react"

import Footer from "./footer/footer"
import { data } from "../../common/data/hosting"
import HostingStyle from "./hosting.style"
import PageBanner from "./page-banner/page-banner"

function Layout({ children }) {
  return (
    <>
      <HostingStyle />
      <PageBanner />
      {children}
      <Footer
        navItems={data.navItems}
        footerAcceptedPayments={data.footerAcceptedPayments}
      />
    </>
  )
}

export default Layout
