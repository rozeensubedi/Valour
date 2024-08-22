import React from "react"
import {FooterStylingWrapper} from "./footer.style"
import LogoImg from "../../../common/assets/images/agency/icon/logo.webp"
import ContactUsForm from "./contact-us/contact-us-form"
import ContactUsInfo from "./contact-us/contact-us-info"

function Footer({quickLinks}) {
    return (
        <FooterStylingWrapper>
            <footer className="site-footer-section">
                <div className="site-footer-area footer-top-area">
                    <div className="wrapper">
                        <div className="column-row">
                            <ContactUsForm/>
                            <ContactUsInfo/>
                        </div>
                    </div>
                </div>
                <div className="site-footer-area footer-bottom-area">
                    <div className="wrapper">
                        <div className="footer-logo">
                            <img src={LogoImg} loading="lazy" alt="Social Link"/>
                        </div>
                        <div className="footer-bottom">
                            <ul className="reset-list-style site-footer-nav">
                                {quickLinks &&
                                    quickLinks.map(({link, title}, index) => {
                                        return (
                                            <li>
                                                <a href={link}>{title}</a>
                                            </li>
                                        )
                                    })}
                            </ul>
                            <div className="footer-copyright-area">
                                Copyright © <a href="#">Valour</a> {new Date().getFullYear()}. All rights reserved.
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </FooterStylingWrapper>
    )
}

export default Footer
