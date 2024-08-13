import React from 'react'
import HeaderStyle from './header.style'
import LogoImg from "../../../common/assets/images/crypto/header/logo.webp"
import { Link } from 'gatsby'

function Header() {
  return (
    <HeaderStyle>
      <div className="site-header site-header-section">
        <div className="wrapper-fluid">
          <div className="section-header-wrapper">
            <div className="section-header header-left-section">
               <Link to='/' aria-label='Homepage'>
               <img src={LogoImg} alt="Site Logo" />
               </Link>
            </div>
            <nav className="section-header header-center-section" aria-label="Main Navigation">
                <ul>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#roadmap">Road Map</a></li>
                    <li><a href="#token">Token</a></li>
                    <li><a href="#team">Team</a></li>
                    <li><a href="#faq">FAQ</a></li>
                </ul>
            </nav>
            <div className="section-header header-right-section">
                <a className="site-button" href="" aria-label="Login">Login</a>
            </div>
          </div>
        </div>
      </div>
    </HeaderStyle>
  )
}

export default Header