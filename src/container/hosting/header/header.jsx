import React from "react"
import HeaderStyleWrapper from "./header.style"
import { MdOutlineKeyboardArrowDown } from "react-icons/md"
import SubMenu from "./sub-menu"

function Header() {
  return (
    <HeaderStyleWrapper>
      <div className="wrapper">
        <nav className="column-row navbar-inner">
          <h2 className="column column-3">Hostie</h2>
          <div className="column column-6">
            <ul className="nav-list">
              <div className="nav-item">
                <li>
                  <a className="" href="#">
                    Home
                    <MdOutlineKeyboardArrowDown />
                  </a>
                </li>
            
              </div>
              <div className="nav-item">
                <li>
                  <a className="" href="#">
                    Pages
                    <MdOutlineKeyboardArrowDown />
                  </a>
                </li>

              </div>
              <div className="nav-item">
                <li>
                  <a className="" href="#">
                    Hosting
                    <MdOutlineKeyboardArrowDown />
                  </a>
                </li>
           <SubMenu/>
              </div>
              <div className="nav-item">
                <li>
                  <a className="" href="#">
                    Domain
                    <MdOutlineKeyboardArrowDown />
                  </a>
                </li>
                {/* <div className="sub-menu">
                  <div className="sub-menu-wrapper"></div>
                </div> */}
              </div>
              <div className="nav-item">
                <li>
                  <a className="" href="#">
                    Technology
                    <MdOutlineKeyboardArrowDown />
                  </a>
                </li>
                {/* <div className="sub-menu">
                  <div className="sub-menu-wrapper"></div>
                </div> */}
              </div>
              <div className="nav-item">
                <li>
                  <a className="" href="#">
                    Help Center
                    <MdOutlineKeyboardArrowDown />
                  </a>
                </li>
              
              </div>
            </ul>
          </div>
          <div className="column column-3">
            <div className="navbar-button-wrapper">
              <button>Client Area</button>
            </div>
          </div>
        </nav>
      </div>
    </HeaderStyleWrapper>
  )
}

export default Header
