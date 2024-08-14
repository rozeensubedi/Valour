import React from "react"
import HeaderStyle from "./header.style"
import LogoImg from "../../../common/assets/images/crypto/header/logo.webp"
import { Link } from "gatsby"
import BasicModal from "../../../common/components/login-register-form"

function Header({ navList }) {
  return (
    <HeaderStyle>
      <div className="site-header site-header-section">
        <div className="wrapper-fluid">
          <div className="section-header-wrapper">
            <div className="section-header header-left-section">
              <Link to="/" aria-label="Homepage">
                <img src={LogoImg} alt="Site Logo" />
              </Link>
            </div>
            <nav
              className="section-header header-center-section"
              aria-label="Main Navigation"
            >
              <ul>
                {navList &&
                  navList.map(({ link, title }, index) => {
                    return (
                      <li key={index}>
                        <a href={link}>{title}</a>
                      </li>
                    )
                  })}
              </ul>
            </nav>
            <div className="section-header header-right-section">
              <BasicModal />
            </div>
          </div>
        </div>
      </div>
    </HeaderStyle>
  )
}

export default Header
