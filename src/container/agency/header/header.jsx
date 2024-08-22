import React from "react"
import { HeaderWrapper } from "./header.style"
import TopHeader from "./top-header"
import Navbar from "./navbar"
function Header({  navbarItems, socialLinks }) {
  return (
    <HeaderWrapper id="header-wrapper">


          <TopHeader socialLinks={socialLinks} />
          <Navbar navbarItems={navbarItems} />


    </HeaderWrapper>
  )
}

export default Header
