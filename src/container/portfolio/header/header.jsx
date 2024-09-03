import React from "react"
import { Link } from "gatsby"
import HeaderStyle from "./header.style"
import LogoImg from "../../../common/assets/images/portfolio/header/logo.webp"

function Header() {
  return (
    <HeaderStyle>
      <div className="site-header-section">
        <div className="wrapper-fluid">
          <div className="site-header-wrapper">
            <div className="header-section header-section-left">
              <div className="header-branding">
                <Link
                  to="/"
                  className="brand-logo"
                  aria-label="Valour Portfolio Home"
                >
                  <img src={LogoImg} alt="Portfolio Logo" loading="lazy" />
                </Link>
              </div>
            </div>
            <div className="header-section header-section-middle hide-on-small">
              <ul>
                <li>
                  <Link to="/">Services</Link>
                </li>
                <li>
                  <Link to="/">Works</Link>
                </li>
                <li>
                  <Link to="/">Resume</Link>
                </li>
                <li>
                  <Link to="/">Skills</Link>
                </li>
                <li>
                  <Link to="/">Testimonials</Link>
                </li>
                <li>
                  <Link to="/">Contact</Link>
                </li>
              </ul>
            </div>
            <div className="header-section header-section-right">
              <Link to="/" className="button button-rounded-medium hide-on-small">
                Hire me!
              </Link>
            </div>
          </div>
        </div>
      </div>
    </HeaderStyle>
  )
}

export default Header
