import React from "react"
import LogoImg from "../../../common/assets/images/travel/header/logo.webp"
import HeaderStyle from "./header.style"
import { Link } from "gatsby"
import SwipeableTemporaryDrawer from "../../../common/components/drawer.jsx"

function Header({ navLinks, socialLinks }) {
  return (
    <HeaderStyle>
      <div className="site-header site-header-section">
        <div className="wrapper-fluid">
          <div className="section-header-wrapper">
            <div className="section-header header-left-section">
              <img
                src={LogoImg}
                alt="Site Logo"
            
              />
            </div>
            <div className="section-header header-center-section">
              <ul>
                {navLinks &&
                  navLinks.map(({ title, link }, index) => {
                    return (
                      <li key={`${title}-${index}`}>
                        <Link to={link}>{title}</Link>
                      </li>
                    )
                  })}
              </ul>
            </div>
            <div className="section-header header-right-section">
              <ul>
                {socialLinks &&
                  socialLinks.map(({ link, icon }, index) => {
                    return (
                      <li key={`link-${index}`}>
                        <a href={link} aria-label="social-link">
                          {icon}
                        </a>
                      </li>
                    )
                  })}
              </ul>
              {/* Offcanvas */}
              <SwipeableTemporaryDrawer>
                <ul className="drawer-list">
                  {navLinks &&
                    navLinks.map(({title, link}, index) => {
                     return <li key={`title-${index}`} className="sub-nav-item">
                      <a href={link}>{title}</a>
                     </li>
                    })}
                
                </ul>
              </SwipeableTemporaryDrawer>
            </div>
          </div>
        </div>
      </div>
    </HeaderStyle>
  )
}

export default Header
