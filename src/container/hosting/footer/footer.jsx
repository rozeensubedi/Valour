import React, {useEffect, useState} from "react"
import FooterList from "../../../common/components/footer-list"
import FooterStyleWrapper from "./footer.style"
import {LiaLinkedinIn} from "react-icons/lia"
import {BsTwitterX} from "react-icons/bs"
import {Link} from "gatsby"
import footerLogo from "../../../common/assets/images/hosting/header/hosting-logo-color.webp"
import FooterForm from "./footer-form/footer-form"
import LogoImg from "../../../common/assets/images/healthcare/logo/healtcare-logo-light.webp";
function Footer({navItems, footerAcceptedPayments, socialLinks}) {
    console.log(socialLinks)
    const [hostingLinks, setHostingLinks] = useState([])
    useEffect(() => {
        let subMenu = []
        navItems.forEach((element, index) => {
            if (element.text === "Hosting") {
                subMenu = element.subMenu
            }
        })
        setHostingLinks(subMenu)
    }, [navItems])
    return (
        <FooterStyleWrapper>
            <div className="site-section site-footer-section">
                <div className="wrapper">
                    <div className="column-row">
                        <div className="column column-4 column-sm-6 column-xs-12 mb-sm-40">
                            <div className="footer-branding">
                                <Link to="/" className="brand-logo">
                                    <img src={footerLogo} alt="Hosting"></img>
                                </Link>
                            </div>
                            <p>
                                A web hosting company with 24/7 customer support.
                                We provide best hosting solutions for your hosting needs. Our
                                clients from personal to corporate. Our data center are all over
                                the world to ensure your website is always up. You can choose
                                shared hosting, vps hosting or cloud hosting. You can also be
                                hosting reseller here. Happy hosting with us.
                            </p>
                            <h3 className="site-title site-title-small">We Accepted</h3>
                            <div className="site-payment-gateway">
                                {footerAcceptedPayments.map((item, index) => {
                                    return (
                                        <Link key={`footerAcceptedPayments${index}`} to="/">
                                            <img src={item} alt={`Accepted Payment ${index + 1}`} loading="lazy"/>
                                        </Link>
                                    )
                                })}
                            </div>
                        </div>
                        <FooterList
                            footerClass="column column-2 column-sm-6 column-xs-12 mb-sm-40"
                            titleClass="site-title site-title-medium"
                            title={"Hosting"}
                            childElement={
                                <ul className="footer-list-items">
                                    {hostingLinks.map(({title, link}, index) => {
                                        return (
                                            <li key={`hostingLinks${index}`}>
                                                <Link to={link}>{title}</Link>
                                            </li>
                                        )
                                    })}
                                </ul>
                            }
                        />
                        <FooterList
                            footerClass="column column-2 column-sm-6 column-xs-12 mb-sm-40"
                            titleClass="site-title site-title-medium"
                            title={"Company"}
                            childElement={
                                <ul className="footer-list-items">
                                    {navItems.map(({link, text}, index) => {
                                        return (
                                            <li key={`footerListnavItems${index}`}>
                                                <Link to={link}>{text}</Link>
                                            </li>
                                        )
                                    })}
                                </ul>
                            }
                        />
                        <div className="column column-4 column-sm-6 column-xs-12">
                            <h2 className="site-title site-title-medium">Newsletter</h2>
                            <p>
                                Signup for our newsletter to get the latest news in your inbox.
                            </p>
                            <FooterForm/>
                            <p>Your email is safe with us. We don't spam.</p>
                            <div className="social-link-wrapper">
                                <h3 className="site-title site-title-small">Follow Us on</h3>
                                <div className="social-links">
                                    {socialLinks &&
                                        socialLinks.map(({icon, link}, index) => {
                                            console.log(link)
                                            return (
                                                <a key={`${link}-index`} href={link} aria-label="social-icon">
                                                    {icon}
                                                </a>
                                            )
                                        })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </FooterStyleWrapper>
    )
}
export default Footer
