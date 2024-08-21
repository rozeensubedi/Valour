import React from "react"
import { HeaderWrapper } from "./header.style"
import TopHeader from "./top-header"
import Navbar from "./navbar"
function Header({ icons, navbarItems, socialLinks }) {
  return (
    <HeaderWrapper id="header-wrapper">


          <TopHeader icons={icons} socialLinks={socialLinks} />
          <Navbar navbarItems={navbarItems} />


    </HeaderWrapper>
  )
}

export default Header
