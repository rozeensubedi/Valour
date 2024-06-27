import React from "react"
import { FaFacebook } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"
import { FaInstagram } from "react-icons/fa"
import { FaPinterestP } from "react-icons/fa"
import HeaderStyle from "./header.style"

function Header() {
  return (
    <HeaderStyle>
        <div className="site-header site-header-section">
            <div className="top-header-section">
                <div className="wrapper">
                    <div className="top-header-content">
                        <div className="top-left-content"></div>
                        <div className="top-right-content">
                            <ul>
                                <li><a href=""><FaFacebook /></a></li>
                                <li><a href=""><FaXTwitter /></a></li>
                                <li><a href=""><FaInstagram /></a></li>
                                <li><a href=""><FaPinterestP /></a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </HeaderStyle>
  )
}

export default Header
