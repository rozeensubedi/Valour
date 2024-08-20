import React from "react"
import { HeaderWrapper } from "./header.style"
import TopHeader from "./top-header"
import Navbar from "./navbar"
function Header({ icons, navbarItems, socialLinks }) {
  return (
    <HeaderWrapper>
      <div id="header-wrapper">
        <div className="wrapper-fluid">
          <TopHeader icons={icons} socialLinks={socialLinks} />
          <Navbar navbarItems={navbarItems} />
        </div>
      </div>
    </HeaderWrapper>
  )
}

export default Header
