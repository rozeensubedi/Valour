import React from "react"
import { FooterStylingWrapper } from "./footer.style"
import LogoImg from "../../../common/assets/images/agency/icon/logo.webp"

function Footer({ quickLinks }) {
  return (
    <FooterStylingWrapper>
      <footer className="site-footer-section">
        <div className="wrapper">
          <div className="footer-logo">
            <img src={LogoImg} loading="lazy" alt="Social Link" />
          </div>
          <div className="footer-bottom">
            <div className="column-row">
              <div className="column column-6 column-md-12 column-sm-12">
                <ul className="quick-link-wrapper">
                  {quickLinks &&
                    quickLinks.map(({ link, title }, index) => {
                      return (
                        <li className="quick-link-item">
                          <a href={link}>{title}</a>
                        </li>
                      )
                    })}
                </ul>
              </div>
              <div className="column column-6 column-md-12 column-sm-12">
                <p>
                  Copyright © <a href="#">Valour</a> {new Date().getFullYear()}.
                  All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </FooterStylingWrapper>
  )
}

export default Footer
