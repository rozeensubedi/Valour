import React from 'react'
import HeaderStyle from './header.style'
import LogoImg from "../../../common/assets/images/hotel/header/logo.webp"

function Header({phoneNumber}) {
  return (
    <HeaderStyle>
      <div className="site-header site-header-section">
        <div className="wrapper-fluid">
          <div className="section-header-wrapper">
            <div className="section-header header-left-section">
              <ul>
                <li>Home</li>
                <li>Stay</li>
                <li>Pages</li>
                <li>News</li>
              </ul>
            </div>
            <div className="section-header header-center-section">
              <img src={LogoImg} alt="Logo Image" />
            </div>
            <div className="section-header header-right-section">
              <ul>
                <li>Tel:{phoneNumber}</li>
                <li><a className="header-button" href="http://" target="_blank" rel="noopener noreferrer">Book Now</a></li>
              </ul>
              
            </div>
          </div>
        </div>
      </div>
    </HeaderStyle>
  )
}

export default Header