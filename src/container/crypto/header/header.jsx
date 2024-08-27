import React from "react"
import HeaderStyle from "./header.style"
import { Link } from "gatsby"
import BasicModal from "../../../common/components/login-register-form/login-register-form"

function Header({ navList, logoImage }) {
  return (
    <HeaderStyle id="home">
      <div className="site-header site-header-section">
        <div className="wrapper-fluid">
          <div className="site-header-wrapper">
            <div className="header-section header-section-left">
              <div className="header-branding">
                <Link
                  to="/"
                  className="brand-logo"
                  aria-label="Valour Crypto Home"
                >
                  <img src={logoImage} alt="Crypto Logo" loading="lazy" />
                </Link>
              </div>
            </div>
            <div className="header-section header-section-middle hide-on-small">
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
            </div>
            <div className="header-section header-section-right">
              <BasicModal buttonClass={"button-small button-rounded-small hide-on-small"}/>
            </div>
          </div>
        </div>
      </div>
    </HeaderStyle>
  )
}

export default Header
