import React from "react"
import { HeaderWrapper } from "./header.style"
import TopHeader from "./top-header"
import Navbar from "./navbar"
function Header(props) {
  return (
    <HeaderWrapper>
      <div id="header-wrapper">
        <div className="wrapper-fluid">
          <TopHeader/>
          <Navbar/>
        </div>
      </div>
    </HeaderWrapper>
  )
}

export default Header
