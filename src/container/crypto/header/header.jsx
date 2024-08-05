import React from 'react'
import HeaderStyle from './header.style'
import LogoImg from "../../../common/assets/images/crypto/header/logo.webp"

function Header() {
  return (
    <HeaderStyle>
      <div className="site-header site-header-section">
        <div className="wrapper-fluid">
          <div className="section-header-wrapper">
            <div className="section-header header-left-section">
                <img src={LogoImg} alt="Site Logo" />
            </div>
            <div className="section-header header-center-section">
                <ul>
                    <li><a href="">Home</a></li>
                    <li><a href="">Services</a></li>
                    <li><a href="">Road Map</a></li>
                    <li><a href="">Token</a></li>
                    <li><a href="">Team</a></li>
                    <li><a href="">FAQ</a></li>
                </ul>
            </div>
            <div className="section-header header-right-section">
                <a className="site-button" href="">Login</a>
            </div>
          </div>
        </div>
      </div>
    </HeaderStyle>
  )
}

export default Header