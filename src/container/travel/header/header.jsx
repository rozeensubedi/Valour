import React from "react"
import LogoImg from "../../../common/assets/images/travel/header/logo.webp"
import HeaderStyle from "./header.style"
import { FaFacebookF, FaXTwitter, FaInstagram, FaPinterestP } from "react-icons/fa6"

function Header() {
  return (
    <HeaderStyle>
      <div className="site-header site-header-section">
        <div className="wrapper-fluid">
          <div className="section-header-wrapper">
            <div className="section-header header-left-section">
              <img src={LogoImg} alt="Logo Image" />
            </div>
            <div className="section-header header-center-section">
                <ul>
                    <li>Home</li>
                    <li>Explore</li>
                    <li>Destination</li>
                    <li>Home</li>
                    <li>Top Places</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>
            </div>
            <div className="section-header header-right-section">
                <ul>
                    <li><a href=""><FaFacebookF /></a></li>
                    <li><a href=""><FaXTwitter /></a></li>
                    <li><a href=""><FaInstagram /></a></li>
                    <li><a href=""><FaPinterestP /></a></li>
                </ul>
            </div>
          </div>
        </div>
      </div>
    </HeaderStyle>
  )
}

export default Header
