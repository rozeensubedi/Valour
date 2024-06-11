import React from "react"
import { HeaderWrapper } from "./header.style"
import TopHeader from "./top-header"
import Navbar from "./navbar"
function Header({icons, navbarItems}) {
  return (
    <HeaderWrapper>
      <div id="header-wrapper">
        <div className="wrapper-fluid">
          <TopHeader icons={icons}/>
          <Navbar navbarItems={navbarItems}/>
        </div>
      </div>
    </HeaderWrapper>
  )
}

export default Header
