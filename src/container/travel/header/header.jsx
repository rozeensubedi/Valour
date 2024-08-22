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
          <div className="site-header-wrapper">
            <div className="header-section header-section-left">
              <Link
                to="/"
                className="brand-logo"
                aria-label="Valour Travel Home"
              ></Link>
              <img src={LogoImg} alt="Site Logo" />
            </div>
            <div className="header-section header-section-middle hide-on-small">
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
            <div className="header-section header-section-right">
              <ul className="hide-on-small">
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
                    navLinks.map(({ title, link }, index) => {
                      return (
                        <li key={`title-${index}`} className="sub-nav-item">
                          <a href={link}>{title}</a>
                        </li>
                      )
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
