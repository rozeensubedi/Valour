import React from "react"
import FooterStyle from "./footer.style"
import Logo from "../../../common/assets/images/hotel/header/logo-footer.webp"

function Footer() {
  return (
    <FooterStyle>
      <div className="footer-section">
        <div className="footer-top">
          <div className="wrapper">
            <div className="column-row">
              <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
                <img className="mb-10" src={Logo} alt="Footer Logo" />
                <p>
                  Dicta sunt explicabo. Nemo enim ipsam volup tatem quia
                  voluptas sit aspernaturaut odit aut fugit, sed quia.
                </p>
                <p>Social Links</p>
              </div>
              <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
                <h2 className="site-title site-title-medium mb-10">
                  Quick Links
                </h2>
                <ul>
                  <li>About Us</li>
                  <li>Ocean Fanatics</li>
                  <li>Villas</li>
                  <li>Culinary</li>
                </ul>
              </div>
              <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
                <h2 className="site-title site-title-medium mb-10">Extras</h2>
                <ul>
                  <li>Contact Us</li>
                  <li>Privacy Policy</li>
                  <li>Terms Conditions</li>
                  <li>FAQs</li>
                </ul>
              </div>
              <div className="column column-3 column-sm-6 column-xs-12">
                <h2 className="site-title site-title-medium mb-10">Address</h2>
                <span className="mb-20">
                  606-3727 Ullamcorper, Street Roseville NH 11523
                </span>
                <span> +1 (414) 968 - 320</span>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p> &copy; Valour is Prodly Owned by WpMotiff</p>
        </div>
      </div>
    </FooterStyle>
  )
}

export default Footer
