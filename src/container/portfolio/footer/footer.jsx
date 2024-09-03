import React from "react"
import FooterStyle from "./footer.style"
import footerLogo from "../../../common/assets/images/portfolio/header/logo.webp"
import { Link } from "gatsby"

function Footer() {
  return (
    <FooterStyle>
      <div className="site-section site-footer-section">
        <div className="wrapper">
          <div className="footer-branding">
            <Link to="/" className="brand-logo">
              <img src={footerLogo} alt="Hosting"></img>
            </Link>
            <div className="footer-menu mb-30">
              <a href="/">Services</a>
              <a href="/">SKill</a>
              <a href="/">Experience</a>
              <a href="/">Portfolio</a>
              <a href="/">Blog</a>
            </div>
            <div className="footer-bottom">
              <p>
                © 2024 All Rights Reserved by <a href="/">Valour</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </FooterStyle>
  )
}

export default Footer
