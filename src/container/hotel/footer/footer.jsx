import React from "react"
import FooterStyle from "./footer.style"
import Logo from "../../../common/assets/images/hotel/header/logo-footer.webp"
import { Link } from "gatsby"

function Footer({ quickLinks, extraLinks, address, number }) {
  return (
    <FooterStyle>
      <div className="footer-section">
        <div className="footer-top">
          <div className="wrapper">
            <div className="column-row">
              <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
                <div className="footer-branding mb-15">
                  <Link to="/" className="brand-logo">
                    <img src={Logo} alt="Hotel"></img>
                  </Link>
                </div>
                <p>
                  {/* Dicta sunt explicabo. Nemo enim ipsam volup tatem quia
                  voluptas sit aspernaturaut odit aut fugit, sed quia. */}
                  Discover the perfect blend of style and relaxation 
                  at Valour. Your unforgettable getaway starts here.
                </p>
                {/* <p>Social Links</p> */}
              </div>
              <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
                <h2 className="site-title site-title-medium mb-10">
                  Quick Links
                </h2>
                <ul>
                  {quickLinks.length > 0 &&
                    quickLinks.map(({ title, link }, index) => {
                      return (
                        <li key={`${title}-${index}`}>
                          <a
                            href={link}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            {title}
                          </a>
                        </li>
                      )
                    })}
                </ul>
              </div>
              <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
                <h2 className="site-title site-title-medium mb-10">Extras</h2>
                <ul>
                  {extraLinks.length > 0 &&
                    extraLinks.map(({ title, link }, index) => {
                      return (
                        <li key={`${title}-${index}`}>
                          <a
                            href={link}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            {title}
                          </a>
                        </li>
                      )
                    })}
                </ul>
              </div>
              <div className="column column-3 column-sm-6 column-xs-12">
                <h2 className="site-title site-title-medium mb-10">Address</h2>
                <span className="mb-20">{address}</span>
                <span> {number}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p> &copy; Valour is Proudly Owned by WpMotif</p>
        </div>
      </div>
    </FooterStyle>
  )
}

export default Footer
