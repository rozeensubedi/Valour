import React from "react"
import Header from "./header/header"
import Footer from "./footer/footer"
import { data } from "../../common/data/hosting"
import HostingStyle from "./hosting.style"

function Layout({ children }) {
  return (
    <>
      <HostingStyle />
      <Header navItems={data.navItems}/>
      {children}
      <Footer
        navItems={data.navItems}
        footerAcceptedPayments={data.footerAcceptedPayments}
      />
    </>
  )
}

export default Layout
